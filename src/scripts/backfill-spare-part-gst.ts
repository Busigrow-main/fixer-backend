import * as dotenv from 'dotenv';
import * as fs from 'fs';
import { MongoClient, ObjectId } from 'mongodb';

dotenv.config();

/**
 * Backfill verified GST metadata (gstRatePercent / hsnCode ONLY) onto
 * existing spare-part catalogue records. Selling prices are GST-inclusive
 * and are never modified; no other field is touched.
 *
 * Safety:
 * - Dry-run by default. Writes happen only with `--execute`.
 * - A mapping file is mandatory: `--map <path.json>`. This script contains
 *   no hardcoded rates or HSN codes — values come solely from the mapping
 *   the business has verified.
 * - Records whose existing GST/HSN differs from the mapping are reported
 *   as conflicts and skipped (never overwritten silently).
 *
 * Mapping format (array):
 *   [
 *     { "_id": "…", "gstRatePercent": 18, "hsnCode": "8526" },
 *     { "sku": "SP-…", "gstRatePercent": 18 },
 *     { "partNumber": "PN-…", "hsnCode": "8415" }
 *   ]
 * Match priority: _id, then sku, then partNumber. Only fields present in an
 * entry are written.
 *
 * Usage:
 *   npx ts-node src/scripts/backfill-spare-part-gst.ts --map verified.json          (dry-run)
 *   npx ts-node src/scripts/backfill-spare-part-gst.ts --map verified.json --execute
 */

type MappingEntry = {
  _id?: string;
  sku?: string;
  partNumber?: string;
  gstRatePercent?: number;
  hsnCode?: string;
};

type PlanRow = {
  _id: string;
  sku?: string;
  name?: string;
  action: 'update' | 'conflict' | 'already-set' | 'not-found' | 'invalid';
  set?: { gstRatePercent?: number; hsnCode?: string };
  reason?: string;
};

function parseArgs(argv: string[]) {
  const execute = argv.includes('--execute');
  const mapIdx = argv.indexOf('--map');
  const mapPath = mapIdx >= 0 ? argv[mapIdx + 1] : undefined;
  return { execute, mapPath };
}

function validateEntry(entry: MappingEntry): string | undefined {
  if (!entry._id && !entry.sku && !entry.partNumber) {
    return 'entry has no _id, sku or partNumber';
  }
  if (entry.gstRatePercent !== undefined) {
    const rate = Number(entry.gstRatePercent);
    if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
      return `invalid gstRatePercent: ${entry.gstRatePercent}`;
    }
  }
  if (entry.hsnCode !== undefined && !String(entry.hsnCode).trim()) {
    return 'hsnCode present but empty';
  }
  if (entry.gstRatePercent === undefined && entry.hsnCode === undefined) {
    return 'entry sets neither gstRatePercent nor hsnCode';
  }
  return undefined;
}

async function main() {
  const { execute, mapPath } = parseArgs(process.argv.slice(2));
  if (!mapPath) {
    throw new Error(
      'Refusing to run without --map <verified-mapping.json> (no hardcoded GST values).',
    );
  }
  const mapping = JSON.parse(
    fs.readFileSync(mapPath, 'utf8'),
  ) as MappingEntry[];
  if (!Array.isArray(mapping) || mapping.length === 0) {
    throw new Error('Mapping file must be a non-empty JSON array.');
  }

  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/fixxer';
  const client = new MongoClient(uri);
  await client.connect();
  const collection = client.db().collection('spareparts');

  const plan: PlanRow[] = [];
  let wouldUpdate = 0;

  for (const entry of mapping) {
    const invalidReason = validateEntry(entry);
    if (invalidReason) {
      plan.push({
        _id: entry._id || '',
        sku: entry.sku,
        action: 'invalid',
        reason: invalidReason,
      });
      continue;
    }

    const filter: Record<string, unknown> =
      entry._id && ObjectId.isValid(entry._id)
        ? { _id: new ObjectId(entry._id) }
        : entry.sku
          ? { sku: entry.sku }
          : { partNumber: entry.partNumber };
    const doc = await collection.findOne(filter, {
      projection: { sku: 1, name: 1, gstRatePercent: 1, hsnCode: 1 },
    });
    if (!doc) {
      plan.push({
        _id: entry._id || '',
        sku: entry.sku,
        action: 'not-found',
        reason: 'no catalogue record matches',
      });
      continue;
    }

    const set: { gstRatePercent?: number; hsnCode?: string } = {};
    let conflict: string | undefined;
    if (entry.gstRatePercent !== undefined) {
      const rate = Number(entry.gstRatePercent);
      if (doc.gstRatePercent === undefined || doc.gstRatePercent === null) {
        set.gstRatePercent = rate;
      } else if (Number(doc.gstRatePercent) !== rate) {
        conflict = `existing gstRatePercent ${doc.gstRatePercent} differs from mapping ${rate}`;
      }
    }
    if (entry.hsnCode !== undefined) {
      const hsn = String(entry.hsnCode).trim().toUpperCase();
      if (!doc.hsnCode) {
        set.hsnCode = hsn;
      } else if (String(doc.hsnCode).toUpperCase() !== hsn) {
        conflict = `existing hsnCode ${doc.hsnCode} differs from mapping ${hsn}`;
      }
    }

    if (conflict) {
      plan.push({
        _id: String(doc._id),
        sku: doc.sku,
        name: doc.name,
        action: 'conflict',
        reason: conflict,
      });
      continue;
    }
    if (Object.keys(set).length === 0) {
      plan.push({
        _id: String(doc._id),
        sku: doc.sku,
        name: doc.name,
        action: 'already-set',
      });
      continue;
    }

    plan.push({
      _id: String(doc._id),
      sku: doc.sku,
      name: doc.name,
      action: 'update',
      set,
    });
    wouldUpdate += 1;

    if (execute) {
      await collection.updateOne({ _id: doc._id }, { $set: set });
    }
  }

  const counts = plan.reduce<Record<string, number>>((acc, row) => {
    acc[row.action] = (acc[row.action] || 0) + 1;
    return acc;
  }, {});

  console.log(
    JSON.stringify(
      {
        mode: execute ? 'EXECUTE' : 'DRY-RUN',
        mappingEntries: mapping.length,
        counts,
        wouldUpdate,
        plan,
      },
      null,
      1,
    ),
  );

  await client.close();
}

main().catch((error) => {
  console.error('BACKFILL ERROR:', error?.message || error);
  process.exit(1);
});

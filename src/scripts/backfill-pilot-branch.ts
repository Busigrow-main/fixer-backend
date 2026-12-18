/**
 * One-off backfill: assign the pilot branch to existing bookings and users.
 * Pilot branch: Patna (one-branch ERP pilot fixture).
 *
 * Dry run (default):  npm run branch:backfill-pilot
 * Apply changes:      npm run branch:backfill-pilot -- --apply
 */
import mongoose from 'mongoose';
import 'dotenv/config';

const PILOT_BRANCH_NAME = 'Patna';

async function run() {
  const apply = process.argv.includes('--apply');
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/fixxer';
  await mongoose.connect(uri);

  const db = mongoose.connection.db!;

  // Find or create the pilot branch document
  let branch = await db
    .collection('branches')
    .findOne({ name: PILOT_BRANCH_NAME });
  if (!branch) {
    if (apply) {
      const res = await db.collection('branches').insertOne({
        name: PILOT_BRANCH_NAME,
        code: 'PAT',
        city: 'Patna',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      branch = { _id: res.insertedId, name: PILOT_BRANCH_NAME };
      console.log(
        `Created pilot branch "${PILOT_BRANCH_NAME}" [${String(branch._id)}]`,
      );
    } else {
      console.log(`Would create pilot branch "${PILOT_BRANCH_NAME}"`);
    }
  }

  if (!branch) {
    await mongoose.disconnect();
    return;
  }

  const branchId = branch._id;

  // Backfill bookings without branchId → pilot branch
  const bookingsWithoutBranch = await db.collection('bookings').countDocuments({
    branchId: { $exists: false },
  });
  console.log(
    `Bookings without branchId → ${PILOT_BRANCH_NAME}: ${bookingsWithoutBranch}`,
  );

  if (apply && bookingsWithoutBranch) {
    const res = await db
      .collection('bookings')
      .updateMany({ branchId: { $exists: false } }, { $set: { branchId } });
    console.log(`Set branchId on ${res.modifiedCount} booking(s).`);
  }

  // Backfill users without branchIds → pilot branch (for non-super-admin staff)
  const usersWithoutBranch = await db.collection('users').countDocuments({
    branchIds: { $exists: false },
    role: { $ne: 'ADMIN' },
  });
  console.log(
    `Non-admin users without branchIds → ${PILOT_BRANCH_NAME}: ${usersWithoutBranch}`,
  );

  if (apply && usersWithoutBranch) {
    const res = await db
      .collection('users')
      .updateMany(
        { branchIds: { $exists: false }, role: { $ne: 'ADMIN' } },
        { $set: { branchIds: [branchId] } },
      );
    console.log(`Set branchIds on ${res.modifiedCount} user(s).`);
  }

  if (!apply) {
    console.log('\nDry run — re-run with --apply to update.');
  }

  await mongoose.disconnect();
}

run().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});

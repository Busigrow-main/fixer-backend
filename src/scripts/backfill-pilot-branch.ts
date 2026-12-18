/**
 * One-off backfill: assign the pilot branch to existing bookings and users.
 * Pilot branch: Patna (one-branch ERP pilot fixture).
 *
 * Dry run (default):  npx ts-node -r tsconfig-paths/register src/scripts/backfill-pilot-branch.ts
 * Apply changes:      same command + --apply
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
  let branch = await db.collection('branches').findOne({ code: 'PAT' }); // same lookup BookingsService uses for new bookings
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

  const branchId = branch?._id;
  // Missing and null both count as "no branch".
  const noBranch = { branchId: null };
  // Only ERP staff are branch-scoped; customers and technicians are left alone.
  const staffWithoutBranch = {
    role: { $ne: 'ADMIN' },
    'staffRoles.0': { $exists: true },
    $or: [{ branchIds: { $exists: false } }, { branchIds: { $size: 0 } }],
  };

  // Backfill bookings without branchId → pilot branch
  const bookingsWithoutBranch = await db
    .collection('bookings')
    .countDocuments(noBranch);
  console.log(
    `Bookings without branchId → ${PILOT_BRANCH_NAME}: ${bookingsWithoutBranch}`,
  );

  if (apply && branchId && bookingsWithoutBranch) {
    const res = await db
      .collection('bookings')
      .updateMany(noBranch, { $set: { branchId } });
    console.log(`Set branchId on ${res.modifiedCount} booking(s).`);
  }

  const usersWithoutBranch = await db
    .collection('users')
    .countDocuments(staffWithoutBranch);
  console.log(
    `ERP staff without branchIds → ${PILOT_BRANCH_NAME}: ${usersWithoutBranch}`,
  );

  if (apply && branchId && usersWithoutBranch) {
    const res = await db
      .collection('users')
      .updateMany(staffWithoutBranch, { $set: { branchIds: [branchId] } });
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

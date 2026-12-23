/**
 * An admin adding a technician is the approval and the verification, so the
 * record must pass every isActive/idVerified gate (technician app, dispatch,
 * open-job claims), not only the admin assign list.
 */
export function approvedTechnician(now = new Date()) {
  return {
    onboardingStatus: 'COMPLETED',
    onboardingCompletedAt: now,
    verificationStatus: 'VERIFIED',
    idVerified: true,
    isActive: true,
    approvedAt: now,
  };
}

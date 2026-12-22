/** ERP staff roles (docs/ERP_ARCHITECTURE.md section 5). Stored in User.staffRoles. */
export const STAFF_ROLES = [
  'SUPPORT',
  'DISPATCH',
  'STORES',
  'FINANCE',
  'SUPERVISOR',
  'BRANCH_OWNER',
] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

/** Roles that own work. BRANCH_OWNER only reads. */
export const OWNER_ROLES = STAFF_ROLES.filter((r) => r !== 'BRANCH_OWNER');

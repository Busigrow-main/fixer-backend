import { Types } from 'mongoose';
import {
  SetMetadata,
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const BRANCH_SCOPE_KEY = 'branchScope';

export const BranchScope = (options?: { requiredRoles?: string[] }) =>
  SetMetadata(BRANCH_SCOPE_KEY, options ?? {});

/** Request after JwtAuthGuard + BranchScopeGuard. */
export type BranchScopedRequest = {
  user: { userId: string; role?: string; staffRoles?: string[] };
  branchScope?: { branchIds: unknown[] };
};

@Injectable()
export class BranchScopeGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<{
      user?: unknown;
      branchScope?: { branchIds: unknown[] };
    }>();
    const user = req.user as
      | {
          branchIds?: unknown[];
          staffRoles?: string[];
          role?: string;
        }
      | undefined;

    if (!user) {
      throw new ForbiddenException('Access denied: no authenticated user');
    }

    const branchIds = (user.branchIds ?? []).filter(Boolean);

    if (branchIds.length === 0) {
      // Only a super-admin (ADMIN, no branches) sees every branch.
      if (user.role === 'ADMIN') return true;
      throw new ForbiddenException('Access denied: no branch assigned');
    }

    req.branchScope = { branchIds };
    return true;
  }
}

/** Mongo filter for a request's branch scope; empty when the user sees all branches. */
export function branchFilter(branchIds?: unknown[]): Record<string, unknown> {
  if (!branchIds?.length) return {};
  // The JWT carries ids as strings and this filter is not auto-cast, so cast here.
  // Invalid ids are dropped; a scoped user with none valid matches nothing.
  const ids = branchIds
    .map(String)
    .filter((id) => Types.ObjectId.isValid(id))
    .map((id) => new Types.ObjectId(id));
  return { branchId: { $in: ids } };
}

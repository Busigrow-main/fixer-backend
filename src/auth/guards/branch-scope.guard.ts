import { SetMetadata, Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const BRANCH_SCOPE_KEY = 'branchScope';

export const BranchScope = (
  options?: { requiredRoles?: string[] },
) => SetMetadata(BRANCH_SCOPE_KEY, options ?? {});

@Injectable()
export class BranchScopeGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const user = req.user as {
      branchIds?: unknown[];
      staffRoles?: string[];
      role?: string;
    } | undefined;

    if (!user) {
      throw new ForbiddenException('Access denied: no authenticated user');
    }

    const branchIds = (user.branchIds ?? []).filter(Boolean);

    if (branchIds.length === 0) {
      return true;
    }

    req.branchScope = { branchIds };
    return true;
  }
}

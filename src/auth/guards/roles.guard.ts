import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles) {
      return true;
    }

    const { user } = context
      .switchToHttp()
      .getRequest<{ user?: { role?: string; staffRoles?: string[] } }>();

    // ERP staff roles (SUPPORT, DISPATCH, …) live in staffRoles, not role.
    const userRoles = [user?.role, ...(user?.staffRoles ?? [])].filter(
      (role): role is string => !!role,
    );
    if (!user || !userRoles.some((role) => requiredRoles.includes(role))) {
      throw new ForbiddenException('Access denied: insufficient permissions');
    }

    return true;
  }
}

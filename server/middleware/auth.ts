import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { db, AdminUser } from '../db';

export const JWT_SECRET = process.env.JWT_SECRET || 'rangmahal-ultra-secure-secret-key-2026-production-token-99x';
export const TOKEN_COOKIE_NAME = 'rangmahal_admin_token';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
    role: AdminUser['role'];
  };
}

/**
 * Server-side authentication verification
 * Extracts token from HttpOnly cookie or Authorization Bearer header
 * Strictly verifies against secret and database active state
 */
export const authenticateAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  let token: string | undefined;

  // Check HttpOnly cookie first
  if (req.cookies && req.cookies[TOKEN_COOKIE_NAME]) {
    token = req.cookies[TOKEN_COOKIE_NAME];
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.substring(7);
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Please log in as an authorized administrator.'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: AdminUser['role']; name: string };

    // Verify user still exists in database and is active
    const users = db.getAdminUsers();
    const user = users.find(u => u.id === decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid session. Administrator account not found.'
      });
    }

    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        error: 'Administrator account is deactivated. Contact the Super Admin.'
      });
    }

    // Attach verified user with trusted role from DB
    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    };

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired session. Please log in again.'
    });
  }
};

/**
 * Server-side Role-Based Access Control (RBAC) middleware
 * Enforces allowed roles on endpoints
 */
export const requireRoles = (...allowedRoles: AdminUser['role'][]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required.'
      });
    }

    // Super Admin has universal access
    if (req.user.role === 'Super Admin') {
      return next();
    }

    if (!allowedRoles.includes(req.user.role)) {
      // Audit unauthorized privilege escalation attempt
      db.logActivity(
        req.user.id,
        req.user.email,
        'UNAUTHORIZED_ACCESS_ATTEMPT',
        `User attempted to access restricted endpoint: ${req.method} ${req.originalUrl}. Required roles: [${allowedRoles.join(', ')}].`,
        req.ip || 'unknown'
      );

      return res.status(403).json({
        success: false,
        error: 'Access denied. You do not possess the required permissions for this action.'
      });
    }

    next();
  };
};

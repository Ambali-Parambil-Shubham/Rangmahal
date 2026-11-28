import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db';
import { JWT_SECRET, TOKEN_COOKIE_NAME, authenticateAdmin, AuthenticatedRequest } from '../middleware/auth';

export const authRouter = express.Router();

/**
 * POST /api/auth/login
 * Validates credentials, issues JWT via HttpOnly cookie and JSON response
 */
authRouter.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required.'
      });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const users = db.getAdminUsers();
    const user = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      // Audit failed attempt without disclosing user existence
      db.logActivity('anonymous', cleanEmail, 'LOGIN_FAILED', 'Invalid credentials supplied.', req.ip || 'unknown');
      return res.status(401).json({
        success: false,
        error: 'Invalid administrator credentials.'
      });
    }

    if (!user.is_active) {
      db.logActivity(user.id, user.email, 'LOGIN_BLOCKED', 'Attempted login to deactivated administrator account.', req.ip || 'unknown');
      return res.status(403).json({
        success: false,
        error: 'Account is deactivated. Please contact the Super Admin.'
      });
    }

    const isValidPassword = await bcrypt.compare(String(password), user.password_hash);
    if (!isValidPassword) {
      db.logActivity(user.id, user.email, 'LOGIN_FAILED', 'Incorrect password attempt.', req.ip || 'unknown');
      return res.status(401).json({
        success: false,
        error: 'Invalid administrator credentials.'
      });
    }

    // Generate JWT token (8 hours expiration)
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    // Update last login
    user.last_login = new Date().toISOString();
    db.save();

    db.logActivity(user.id, user.email, 'LOGIN_SUCCESS', `Successful login as ${user.role}.`, req.ip || 'unknown');

    // Set secure HttpOnly cookie
    res.cookie(TOKEN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 8 * 60 * 60 * 1000 // 8 hours
    });

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (err: any) {
    console.error('Login error:', err);
    return res.status(500).json({
      success: false,
      error: 'An unexpected authentication error occurred.'
    });
  }
});

/**
 * GET /api/auth/me
 * Retrieves profile of authenticated administrator
 */
authRouter.get('/me', authenticateAdmin, (req: AuthenticatedRequest, res: Response) => {
  return res.json({
    success: true,
    user: req.user
  });
});

/**
 * POST /api/auth/logout
 * Clears session cookie and invalidates client session
 */
authRouter.post('/logout', authenticateAdmin, (req: AuthenticatedRequest, res: Response) => {
  if (req.user) {
    db.logActivity(req.user.id, req.user.email, 'LOGOUT', 'Administrator logged out.', req.ip || 'unknown');
  }

  res.clearCookie(TOKEN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  });

  return res.json({
    success: true,
    message: 'Logged out successfully.'
  });
});

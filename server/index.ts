import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import fs from 'fs';
import { authRouter } from './routes/auth';
import { publicRouter } from './routes/public';
import { adminRouter } from './routes/admin';

const app = express();
const PORT = process.env.PORT || 5000;

// Security Headers with Helmet
app.use(helmet({
  contentSecurityPolicy: false, // Allows flexible font/image CDNs
  crossOriginEmbedderPolicy: false
}));

// CORS Configuration
app.use(cors({
  origin: true,
  credentials: true
}));

// Body & Cookie Parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Rate Limiter for Login to prevent brute-force attacks
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Generous limit allowing multi-role switching & comprehensive automated testing
  message: {
    success: false,
    error: 'Too many login attempts from this IP. Please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Rate Limiter for Public Enquiry Submissions to prevent spam
const enquiryLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 20,
  message: {
    success: false,
    error: 'Too many enquiry requests. Please contact us directly via WhatsApp.'
  }
});

// Static Uploads Serving
const uploadsPath = path.resolve(process.cwd(), 'public', 'uploads');
app.use('/uploads', express.static(uploadsPath));

// API Routes
app.use('/api/auth/login', loginLimiter);
app.use('/api/auth', authRouter);
app.use('/api/enquiries', enquiryLimiter, publicRouter);
app.use('/api/public', publicRouter);
app.use('/api/admin', adminRouter);

// Serve Production Frontend SPA if dist directory exists
const distPath = path.resolve(process.cwd(), 'dist');
app.use(express.static(distPath));

// Client-side routing fallback for public and /admin/* routes
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api') && !req.path.startsWith('/uploads')) {
    const indexPath = path.join(distPath, 'index.html');
    if (fs.existsSync(indexPath)) {
      return res.sendFile(indexPath);
    }
  }
  next();
});

// Global Error Handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'An internal server error occurred.'
  });
});

app.listen(PORT, () => {
  console.log(`[Rangmahal CMS Server] Secure API & CMS Server listening on port ${PORT}`);
  console.log(`[Rangmahal CMS Server] Public Website: http://localhost:${PORT}/`);
  console.log(`[Rangmahal CMS Server] Admin Dashboard: http://localhost:${PORT}/admin/login`);
});

export default app;

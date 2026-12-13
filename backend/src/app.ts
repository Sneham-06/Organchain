// ─────────────────────────────────────────────────────────────
//  OrganChain Backend — Express App
// ─────────────────────────────────────────────────────────────
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import donorRoutes      from './routes/donors';
import recipientRoutes  from './routes/recipients';
import matchingRoutes   from './routes/matching';
import blockchainRoutes from './routes/blockchain';
import profileRoutes    from './routes/profiles';
import chatRoutes       from './routes/chat';
import { errorHandler } from './middleware/errorHandler';
import { notFound }     from './middleware/notFound';

const app = express();

// ── Security & Parsing ──────────────────────────────────────
app.use(helmet());
const allowedOrigins = new Set(
  [process.env.FRONTEND_URL, process.env.CORS_ALLOWED_ORIGINS]
    .filter(Boolean)
    .flatMap((value) => value!.split(','))
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean),
);

if (process.env.NODE_ENV !== 'production') {
  [
    'http://localhost:4028',
    'http://127.0.0.1:4028',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ].forEach((origin) => allowedOrigins.add(origin));
}

app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      allowedOrigins.has(origin)
    ) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
  credentials: true,
}));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// ── Logging ─────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// ── Rate Limiting ────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000,                 // Allow up to 1000 requests per window per IP
  standardHeaders: true,     // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false,      // Disable the `X-RateLimit-*` headers
  message: { error: 'Too many requests, please try again later.' },
  skip: (req) => req.ip === '::1' || req.ip === '127.0.0.1', // Skip rate limit for localhost
});
app.use('/api', limiter);

// ── Health Check ─────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── API Routes ───────────────────────────────────────────────
app.use('/api/donors',      donorRoutes);
app.use('/api/recipients',  recipientRoutes);
app.use('/api/matching',    matchingRoutes);
app.use('/api/blockchain',  blockchainRoutes);
app.use('/api/profiles',    profileRoutes);
app.use('/api/chat',        chatRoutes);

// ── Error Handling ───────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

export default app;

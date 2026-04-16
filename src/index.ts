import express, { Request, Response, NextFunction } from 'express';
import { createLogger } from './utils/logger';

const log = createLogger('Server');
const app = express();
const PORT = parseInt(process.env['PORT'] ?? '3000', 10);

app.use(express.json());

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', ts: new Date().toISOString() });
});

// ─── Root ─────────────────────────────────────────────────────────────────────
app.get('/', (_req: Request, res: Response) => {
  res.json({ service: 'rpa-attendance-bridge', version: '1.0.0' });
});

// ─── Global error handler ─────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  log.error('Unhandled request error', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  log.info(`Server running on port ${PORT} [${process.env['NODE_ENV'] ?? 'development'}]`);
});

// Surface uncaught exceptions before PM2 restarts the process
process.on('uncaughtException', (err) => {
  log.error('Uncaught Exception', err);
});

process.on('unhandledRejection', (reason) => {
  log.error('Unhandled Rejection', reason instanceof Error ? reason : new Error(String(reason)));
});
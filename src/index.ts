// src/index.ts - Main Application Entry Point
import express, { Request, Response } from 'express';
import config from './config';
import { logger } from './utils/logger';
import { healthCheck, notFoundHandler, errorHandler } from './utils/middleware';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req: Request, res: Response, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'RPA Attendance Bridge API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString(),
  });
});

// Health check endpoint
if (config.enableHealthCheck) {
  app.get('/health', healthCheck);
}

// Crash test endpoint (for testing PM2 auto-restart)
if (config.enableCrashTest) {
  app.get('/crash-test', (req: Request, res: Response) => {
    res.send('Crash test initiated...');
    setTimeout(() => {
      logger.warn('Intentional crash triggered for testing...');
      throw new Error('Boom! Testing auto-restart.');
    }, 1000);
  });
}

// 404 Handler
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

// Graceful Shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received. Shutting down gracefully...');
  process.exit(0);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error(`Uncaught Exception: ${err.message}`);
  logger.error(`Stack: ${err.stack}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
});

// Start server
app.listen(config.port, config.host, () => {
  logger.info(`[${config.appName}] Server running on http://${config.host}:${config.port}`);
  logger.info(`Environment: ${config.nodeEnv}`);
  logger.info(`PM2 Exec Mode: ${config.pm2ExecMode}`);
  logger.info(`Instances: ${config.pm2Instances}`);
});

export default app;
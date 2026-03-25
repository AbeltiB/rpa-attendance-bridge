// src/index.ts
import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World! System is Robust.');
});

app.get('/crash-test', (req: Request, res: Response) => {
  // Visit this endpoint to test if PM2 auto-restarts the app
  setTimeout(() => {
    console.log('Intentional crash triggered...');
    throw new Error('Boom! Testing auto-restart.');
  }, 1000);
});

app.listen(PORT, () => {
  console.log(`[Server] Running on port ${PORT} at ${new Date().toISOString()}`);
});

// Handle uncaught exceptions to log them before PM2 restarts
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});
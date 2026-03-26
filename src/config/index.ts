import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config();

export interface Config {
  // Application
  nodeEnv: string;
  appName: string;
  port: number;
  host: string;
  
  // PM2
  pm2Instances: number | string;
  pm2ExecMode: string;
  pm2MaxRestarts: number;
  pm2MinUptime: string;
  pm2LogDateFormat: string;
  
  // Logging
  logLevel: string;
  logDir: string;
  
  // Feature Flags
  enableCrashTest: boolean;
  enableHealthCheck: boolean;
}

const config: Config = {
  // Application
  nodeEnv: process.env.NODE_ENV || 'development',
  appName: process.env.APP_NAME || 'rpa-attendance-bridge',
  port: parseInt(process.env.PORT || '3000', 10),
  host: process.env.HOST || 'localhost',
  
  // PM2
  pm2Instances: process.env.PM2_INSTANCES || 1,
  pm2ExecMode: process.env.PM2_EXEC_MODE || 'fork',
  pm2MaxRestarts: parseInt(process.env.PM2_MAX_RESTARTS || '5', 10),
  pm2MinUptime: process.env.PM2_MIN_UPTIME || '10s',
  pm2LogDateFormat: process.env.PM2_LOG_DATE_FORMAT || 'YYYY-MM-DD HH:mm:ss',
  
  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',
  logDir: process.env.LOG_DIR || './logs',
  
  // Feature Flags
  enableCrashTest: process.env.ENABLE_CRASH_TEST === 'true',
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK !== 'false',
};

export default config;

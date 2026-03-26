// ecosystem.config.js - PM2 Configuration
const config = {
  apps: [
    {
      name: process.env.APP_NAME || 'rpa-attendance-bridge',
      script: './dist/index.js',
      instances: process.env.PM2_INSTANCES || 1,
      exec_mode: process.env.PM2_EXEC_MODE || 'fork',
      env: {
        NODE_ENV: process.env.NODE_ENV || 'development',
        PORT: process.env.PORT || 3000,
        HOST: process.env.HOST || 'localhost',
      },
      env_production: {
        NODE_ENV: 'production',
      },
      env_staging: {
        NODE_ENV: 'staging',
      },
      error_file: process.env.LOG_DIR || './logs' + '/err.log',
      out_file: process.env.LOG_DIR || './logs' + '/out.log',
      log_date_format: process.env.PM2_LOG_DATE_FORMAT || 'YYYY-MM-DD HH:mm:ss',
      max_restarts: parseInt(process.env.PM2_MAX_RESTARTS || '5', 10),
      min_uptime: process.env.PM2_MIN_UPTIME || '10s',
      
      // Advanced PM2 options
      restart_delay: 4000,
      watch: false,
      ignore_watch: ['node_modules', 'logs', 'dist'],
      merge_logs: true,
      autorestart: true,
      max_memory_restart: process.env.PM2_MAX_MEMORY || '1G',
    },
  ],
};

module.exports = config;
// ecosystem.config.js
module.exports = {
  apps: [
    // ── Express API server ───────────────────────────────────────────────────
    {
      name: 'rpa-server',
      script: './dist/index.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: './logs/server-err.log',
      out_file: './logs/server-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      max_restarts: 10,
      min_uptime: '10s',
      watch: false,
    },

    // ── Automation runner (triggered via cron or manually) ───────────────────
    {
      name: 'rpa-automation',
      script: './dist/automation-runner.js',
      args: '--task=login',
      autorestart: false,           // one-shot; PM2 will not auto-restart
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
      },
      error_file: './logs/automation-err.log',
      out_file: './logs/automation-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
    },
  ],
};
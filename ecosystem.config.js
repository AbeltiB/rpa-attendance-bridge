// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "robust-ts-app",
      script: "./dist/index.js", // Runs compiled JS, not TS
      instances: 1,              // Number of instances (use 'max' for clustering)
      exec_mode: "fork",         // Use 'cluster' for instances > 1
      env: {
        NODE_ENV: "production",
        PORT: 3000
      },
      error_file: "./logs/err.log",
      out_file: "./logs/out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      max_restarts: 5,           // Prevent infinite restart loops
      min_uptime: "10s"          // If it crashes before 10s, don't restart immediately
    },
  ],
};
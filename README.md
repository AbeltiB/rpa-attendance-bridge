# RPA Attendance Bridge

A robust, configurable infrastructure for RPA automation with PM2 process management support.

## Features

- ✅ **PM2 Integration**: Full PM2 support with configurable process management
- ✅ **Environment Variables**: All configurations via `.env` file
- ✅ **TypeScript**: Full TypeScript support with strict type checking
- ✅ **Modular Structure**: Scalable project structure for RPA modules
- ✅ **Health Checks**: Built-in health check endpoints
- ✅ **Logging**: Configurable logging system
- ✅ **Error Handling**: Global error handling and graceful shutdown
- ✅ **Hot Reload Ready**: Easy to extend with watch mode

## Project Structure

```
rpa-attendance-bridge/
├── src/
│   ├── config/          # Configuration management
│   │   └── index.ts
│   ├── utils/           # Utility functions
│   │   ├── logger.ts
│   │   └── middleware.ts
│   ├── modules/         # RPA modules (to be implemented)
│   └── index.ts         # Main entry point
├── logs/                # Application logs
├── ecosystem.config.js  # PM2 configuration
├── .env.example         # Environment variables template
└── package.json
```

## Installation

```bash
npm install
```

## Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` to customize your settings:
```env
# Application Configuration
NODE_ENV=development
APP_NAME=rpa-attendance-bridge
PORT=3000
HOST=localhost

# PM2 Configuration
PM2_INSTANCES=1
PM2_EXEC_MODE=fork
PM2_MAX_RESTARTS=5
PM2_MIN_UPTIME=10s

# Logging Configuration
LOG_LEVEL=info
LOG_DIR=./logs

# Feature Flags
ENABLE_CRASH_TEST=false
ENABLE_HEALTH_CHECK=true
```

## Scripts

### Development
```bash
npm run dev          # Run in development mode with ts-node
npm run build        # Compile TypeScript to JavaScript
npm run start        # Run compiled JavaScript
```

### PM2 Management
```bash
npm run pm2:start    # Start application with PM2
npm run pm2:start:prod  # Start in production mode
npm run pm2:stop     # Stop PM2 processes
npm run pm2:restart  # Restart PM2 processes
npm run pm2:delete   # Delete PM2 processes
npm run pm2:logs     # View PM2 logs
npm run pm2:monit    # Monitor PM2 processes
```

### Utilities
```bash
npm run clean        # Remove dist directory
npm run rebuild      # Clean and rebuild
```

## API Endpoints

- `GET /` - API info and status
- `GET /health` - Health check endpoint (configurable)
- `GET /crash-test` - Crash test endpoint for PM2 testing (configurable)

## PM2 Configuration

The `ecosystem.config.js` is fully configurable via environment variables:

- **App Name**: `APP_NAME`
- **Instances**: `PM2_INSTANCES` (use 'max' for cluster mode)
- **Exec Mode**: `PM2_EXEC_MODE` (fork or cluster)
- **Max Restarts**: `PM2_MAX_RESTARTS`
- **Min Uptime**: `PM2_MIN_UPTIME`
- **Log Directory**: `LOG_DIR`
- **Memory Limit**: `PM2_MAX_MEMORY`

## Extending for RPA

To add RPA modules:

1. Create a new module in `src/modules/`
2. Import and use in `src/index.ts`
3. Add any required configuration to `src/config/index.ts`
4. Update `.env` with new variables if needed

## License

ISC
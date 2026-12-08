const logger = require('../utils/logger');

function validateEnv() {
  const required = ['PORT', 'DB_PATH', 'JWT_SECRET'];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    logger.error({ component: 'Config', operation: 'validateEnv', details: { missing } });
    console.error('CONFIG_ERROR: Missing environment variables: ' + missing.join(', '));
    process.exit(1);
  }
}

module.exports = { validateEnv };

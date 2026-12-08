const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const logFilePath = path.join(logsDir, 'server.log');
const SENSITIVE_KEYS = ['password', 'token', 'jwt', 'secret', 'email', 'fullName'];

function maskData(data) {
  if (!data || typeof data !== 'object') return data;
  const copy = { ...data };
  for (const key of Object.keys(copy)) {
    if (SENSITIVE_KEYS.some((s) => key.toLowerCase().includes(s.toLowerCase()))) {
      copy[key] = '***MASKED***';
    }
  }
  return copy;
}

function writeLog(level, { reqId = 'sys', component = 'Backend', operation = '-', details = {} }) {
  const timestamp = new Date().toISOString();
  const safeDetails = JSON.stringify(maskData(details));
  const line = `[${timestamp}] ${level} [req_id=${reqId}] [${component}] op=${operation} ${safeDetails}\n`;
  fs.appendFileSync(logFilePath, line, 'utf8');
}

module.exports = {
  info: (meta) => writeLog('INFO', meta),
  warn: (meta) => writeLog('WARN', meta),
  error: (meta) => writeLog('ERROR', meta),
  maskData
};


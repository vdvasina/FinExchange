const fs = require('fs');
const path = require('path');

function logApplicationEvent(level, requestId, operation, userId, appId, result) {
  const timestamp = new Date().toISOString();
  // Пароли, токены и ФИО сюда не передаются (защита ПДн по требованиям 14 семинара)
  const logLine = `${timestamp} | ${level} | req_id=${requestId} | ApplicationService | ${operation} | user_id=${userId}, app_id=${appId} | ${result}\n`;
  
  const logFilePath = path.join(__dirname, '..', 'server.log');
  fs.appendFileSync(logFilePath, logLine, 'utf8');
  console.log(logLine.trim());
}

module.exports = { logApplicationEvent };

const fs = require('fs');
const path = require('path');
const { LOG_PATH } = require('../config/env');

const dir = path.dirname(LOG_PATH);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

function log(method, url, statusCode, duration) {
  const entry = {
    timestamp: new Date().toISOString(),
    method,
    url,
    statusCode,
    duration: `${duration}ms`
  };
  const line = JSON.stringify(entry) + '\n';

  fs.appendFile(LOG_PATH, line, (err) => {
    if (err) {
      console.error('Error writing log:', err);
    }
  });
}

module.exports = { log };

const fs = require('fs');
const path = require('path');
const morgan = require('morgan');
const rfs = require('rotating-file-stream');

// ensure log directory exists at project root ./logs
const logDir = path.join(__dirname, '..', '..', 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });

// create a rotating write stream (daily)
const accessLogStream = rfs.createStream('access.log', {
  interval: '1d', // rotate daily
  path: logDir
});

module.exports = function registerMorgan(app) {
  const format = process.env.MORGAN_FORMAT || (process.env.NODE_ENV === 'production' ? 'combined' : 'dev');

  // write logs to file (combined) and console in non-production
  app.use(morgan(format, { stream: accessLogStream }));
  if (process.env.NODE_ENV !== 'production') {
    app.use(morgan('dev'));
  }
};

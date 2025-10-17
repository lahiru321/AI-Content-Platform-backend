const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const os = require('os');
const path = require('path');

const { connect, disconnect } = require('./db/mongoose');
const logger = require('./middleware/logger');
const registerMorgan = require('./middleware/morgan');
const helloRoutes = require('./routes/hello');
const indexRoutes = require('./routes/index');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
// request logging: morgan (file + console)
registerMorgan(app);
app.use(logger);

// Mount routes
app.use('/api/hello', helloRoutes);
// Root route
app.use('/', indexRoutes);

// Health
app.get('/health', (req, res) => res.sendStatus(200));

// Static docs (if any)
app.use('/docs', express.static(path.join(__dirname, '..', 'docs')));

// Basic error handler
app.use((err, req, res, next) => {
  console.error(err && err.stack ? err.stack : err);
  res.status(500).json({ error: 'Internal Server Error' });
});

async function start() {
  try {
    await connect();
    const server = app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });

    const graceful = async () => {
      console.log('Shutting down...');
      server.close(async () => {
        await disconnect();
        process.exit(0);
      });
    };

    process.on('SIGINT', graceful);
    process.on('SIGTERM', graceful);
  } catch (err) {
    console.error('Failed to start application due to DB error:', err);
    process.exit(1);
  }
}

start();

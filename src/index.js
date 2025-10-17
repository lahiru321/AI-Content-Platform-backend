const express = require('express');
const os = require('os');
const path = require('path');

const logger = require('./middleware/logger');
const registerMorgan = require('./middleware/morgan');
const helloRoutes = require('./routes/hello');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
// request logging: morgan (file + console)
registerMorgan(app);
app.use(logger);

// Mount routes
app.use('/api/hello', helloRoutes);

// Health
app.get('/health', (req, res) => res.sendStatus(200));

// Static docs (if any)
app.use('/docs', express.static(path.join(__dirname, '..', 'docs')));

// Basic error handler
app.use((err, req, res, next) => {
  console.error(err && err.stack ? err.stack : err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

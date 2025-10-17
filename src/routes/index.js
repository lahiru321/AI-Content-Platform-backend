const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'AI Content Platform Backend' });
});

module.exports = router;

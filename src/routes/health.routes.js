const express = require('express');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    service: 'StyleMate AI',
    status: 'running',
  });
});

module.exports = router;

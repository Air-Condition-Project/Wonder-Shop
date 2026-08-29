const express = require('express');
const router = express.Router();

router.get('/status', (req, res) => {
  res.json({
    status: 'Scraper service active',
    lastRun: new Date().toISOString(),
    cacheEnabled: true
  });
});

router.get('/info', (req, res) => {
  res.json({
    name: 'Froza Affiliate Scraper',
    description: 'Scrapes products from Froza marketplace with affiliate links',
    endpoints: [
      'GET /api/products - Get all products',
      'GET /api/products/search?q=query - Search products',
      'POST /api/products/scrape - Trigger manual scrape'
    ]
  });
});

module.exports = router;

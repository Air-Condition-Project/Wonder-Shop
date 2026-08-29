const express = require('express');
const FrozaScraper = require('../scraper');
const router = express.Router();

let cachedProducts = [];
let lastScrapedTime = null;
const CACHE_DURATION = 3600000; // 1 hour in milliseconds

// Get all products
router.get('/', async (req, res) => {
  try {
    const now = Date.now();
    
    // Return cached products if fresh
    if (cachedProducts.length > 0 && lastScrapedTime && (now - lastScrapedTime) < CACHE_DURATION) {
      return res.json({
        products: cachedProducts,
        cached: true,
        timestamp: lastScrapedTime
      });
    }
    
    // Scrape fresh products
    const scraper = new FrozaScraper();
    const products = await scraper.scrapeProducts();
    
    cachedProducts = products;
    lastScrapedTime = now;
    
    res.json({
      products,
      cached: false,
      timestamp: now
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products', message: error.message });
  }
});

// Search products
router.get('/search', (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Search query required' });
  }
  
  const results = cachedProducts.filter(product =>
    product.title.toLowerCase().includes(q.toLowerCase())
  );
  
  res.json({ results, count: results.length });
});

// Trigger manual scrape
router.post('/scrape', async (req, res) => {
  try {
    const scraper = new FrozaScraper();
    const products = await scraper.scrapeProducts();
    
    cachedProducts = products;
    lastScrapedTime = Date.now();
    
    res.json({
      success: true,
      productsCount: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({ error: 'Scraping failed', message: error.message });
  }
});

module.exports = router;

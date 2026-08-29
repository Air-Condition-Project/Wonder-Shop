const axios = require('axios');
const cheerio = require('cheerio');
const puppeteer = require('puppeteer');

const FROZA_URL = process.env.FROZA_AFFILIATE_URL || 'https://get-froza.com/int/v3/uk/index.html?b=822&cv=19&eaprice=0&region=uk&_ef_transaction_id=&uid=14144&oid=749&affid=758&source_id=9724&sub1=9724&sub2=&sub3=f045bfed603642c39224d5e574280213&transaction_id=5d30eb8f4b3646a59ec82aead1f6e1da';

class FrozaScraper {
  constructor() {
    this.browser = null;
    this.products = [];
  }

  async initBrowser() {
    this.browser = await puppeteer.launch({ headless: 'new' });
  }

  async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  async scrapeProducts() {
    try {
      await this.initBrowser();
      const page = await this.browser.newPage();
      
      console.log('Loading Froza marketplace...');
      await page.goto(FROZA_URL, { waitUntil: 'networkidle2', timeout: 30000 });
      
      // Wait for products to load
      await page.waitForSelector('.product-item, [class*="product"], [class*="item"]', { timeout: 5000 }).catch(() => null);
      
      // Extract product data
      const products = await page.evaluate(() => {
        const productElements = document.querySelectorAll('[class*="product"], [class*="item"]');
        const results = [];
        
        productElements.forEach((element) => {
          const title = element.querySelector('h2, h3, [class*="title"], [class*="name"]')?.textContent?.trim();
          const price = element.querySelector('[class*="price"], .amount')?.textContent?.trim();
          const image = element.querySelector('img')?.src;
          const link = element.querySelector('a')?.href || FROZA_URL;
          
          if (title && price) {
            results.push({
              title,
              price,
              image,
              link,
              source: 'Froza',
              scrapedAt: new Date().toISOString()
            });
          }
        });
        
        return results;
      });
      
      console.log(`Scraped ${products.length} products`);
      this.products = products;
      
      await this.closeBrowser();
      return products;
    } catch (error) {
      console.error('Scraping error:', error);
      await this.closeBrowser();
      throw error;
    }
  }

  async getProducts() {
    return this.products;
  }
}

module.exports = FrozaScraper;

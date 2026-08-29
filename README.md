# Wonder Shop - Organic Market Affiliate Site

Wonder Shop is an e-commerce marketplace that aggregates and displays products from Froza with your affiliate links. Built as an organic market platform to help you monetize affiliate partnerships.

## Features

- 🛍️ **Product Scraping**: Automatically scrapes products from Froza marketplace
- 🔍 **Search Functionality**: Search products by title or keywords
- 💾 **Caching System**: Caches products for 1 hour to reduce scraping load
- 📱 **Responsive Design**: Mobile-friendly interface
- 🔗 **Affiliate Links**: Direct links to your Froza affiliate pages
- ⚡ **Fast Performance**: Optimized for speed and user experience

## Tech Stack

**Backend:**
- Node.js with Express
- Puppeteer for dynamic content scraping
- Cheerio for HTML parsing
- Axios for HTTP requests

**Frontend:**
- React 18
- React Router for navigation
- Modern CSS for responsive design

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/Air-Condition-Project/Wonder-Shop.git
cd Wonder-Shop
```

2. Install dependencies:
```bash
npm install
cd client && npm install && cd ..
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
NODE_ENV=development
FROZA_AFFILIATE_URL=your_affiliate_url_here
```

## Running the Application

### Development Mode (both backend and frontend)
```bash
npm run dev
```

This runs:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### Backend Only
```bash
npm start
```

### Frontend Only
```bash
cd client && npm start
```

### Manual Scraping
```bash
npm run scrape
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (cached)
- `GET /api/products/search?q=query` - Search products
- `POST /api/products/scrape` - Trigger manual scrape

### Scraper Info
- `GET /api/scraper/status` - Scraper service status
- `GET /api/scraper/info` - Service information

## Project Structure

```
Wonder-Shop/
├── server/
│   ├── index.js              # Main server file
│   ├── scraper.js            # Froza scraper logic
│   └── routes/
│       ├── products.js       # Product endpoints
│       └── scraper.js        # Scraper endpoints
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js            # Main React component
│       ├── index.js          # React entry point
│       └── index.css         # Global styles
├── package.json
├── .env.example
└── README.md
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `FROZA_AFFILIATE_URL` - Your Froza affiliate URL with all parameters

## Deployment

### Heroku
1. Create a Heroku app
2. Set environment variables
3. Push to Heroku:
```bash
git push heroku froza-scraper:main
```

### Vercel/Netlify (Frontend Only)
Build the frontend and deploy the static files:
```bash
npm run build
```
The `client/build` folder can be deployed to Vercel or Netlify.

## Customization

### Change Affiliate URL
Update `FROZA_AFFILIATE_URL` in `.env`

### Modify Product Selectors
Edit `server/scraper.js` to match Froza's HTML structure:
```javascript
// Update these selectors based on actual HTML
const productElements = document.querySelectorAll('.product-item');
```

### Customize Styling
Edit `client/src/index.css` for brand colors and design

## Troubleshooting

### Products not loading
1. Check if Froza URL is accessible
2. Verify selectors in `scraper.js` match current HTML
3. Check browser console for errors
4. Run manual scrape: `npm run scrape`

### Port already in use
```bash
PORT=3001 npm start
```

### Puppeteer installation issues
```bash
npm install --no-save puppeteer
```

## Performance Tips

1. **Caching**: Products are cached for 1 hour
2. **Lazy Loading**: Consider adding image lazy loading
3. **CDN**: Use a CDN for static assets in production
4. **Database**: Add MongoDB for persistent product storage

## Roadmap

- [ ] Multi-marketplace support (Shopee, Mercado Livre, AliExpress)
- [ ] User authentication
- [ ] Product reviews and ratings
- [ ] Shopping cart functionality
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics integration

## Support

For issues or questions, open a GitHub issue or contact the maintainers.

## License

MIT License - See LICENSE file for details

## Disclaimer

This project is for educational purposes. Ensure compliance with Froza's Terms of Service and robots.txt when scraping.

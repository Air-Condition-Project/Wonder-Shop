# Deployment Guide for Wonder Shop

## Option 1: Heroku (Recommended for Full Stack)

### Prerequisites
- Heroku CLI installed
- Git repository initialized

### Steps

1. Create a Heroku app:
```bash
heroku create your-app-name
```

2. Set environment variables:
```bash
heroku config:set FROZA_AFFILIATE_URL="your_url_here"
heroku config:set NODE_ENV=production
```

3. Add Procfile:
```bash
echo "web: npm start" > Procfile
```

4. Deploy:
```bash
git push heroku froza-scraper:main
```

5. View logs:
```bash
heroku logs --tail
```

## Option 2: Railway.app (Easy Setup)

1. Connect your GitHub repo to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically on git push

## Option 3: DigitalOcean App Platform

1. Connect GitHub repo
2. Configure build and run commands:
   - Build: `npm install && cd client && npm install && cd ..`
   - Run: `npm start`
3. Set environment variables
4. Deploy

## Option 4: Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN cd client && npm install && npm run build && cd ..
EXPOSE 5000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t wonder-shop .
docker run -p 5000:5000 -e FROZA_AFFILIATE_URL="your_url" wonder-shop
```

## Option 5: Vercel (Frontend Only)

For frontend-only deployment:

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy from `client` directory:
```bash
cd client
vercel
```

3. Update API endpoint to point to your backend

## Environment Setup for Production

### Security
- Use HTTPS only
- Set NODE_ENV=production
- Use strong secrets for any APIs
- Enable CORS properly

### Performance
- Enable compression
- Set up CDN for static assets
- Use database for caching instead of memory
- Set up monitoring/logging

### Monitoring
- Use New Relic or DataDog
- Set up error tracking with Sentry
- Monitor scraping health
- Track API response times

## Scheduled Scraping

Add to Heroku Scheduler or use node-cron:

```javascript
const cron = require('node-cron');
const FrozaScraper = require('./scraper');

// Run scraper every 6 hours
cron.schedule('0 */6 * * *', async () => {
  console.log('Running scheduled scrape...');
  const scraper = new FrozaScraper();
  await scraper.scrapeProducts();
});
```

## Database Setup (Optional)

For persistent storage, add MongoDB:

```bash
heroku addons:create mongolab:sandbox
```

Then update `scraper.js` to store products in MongoDB.

## Custom Domain

1. Add domain to Heroku app
2. Update DNS records to point to Heroku
3. Enable SSL certificates

## Troubleshooting Deployments

### Build fails
- Check build logs
- Ensure all dependencies in package.json
- Verify Node version compatibility

### App crashes
- Check environment variables are set
- Review app logs
- Test locally before deploying

### Scraper timeout
- Increase timeout settings
- Use headless browser with less memory
- Implement retry logic

# Deployment Guide

## Vercel Deployment (Recommended)

### Method 1: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd habit-tracker
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? Yes
   - Which scope? (Select your account)
   - Link to existing project? No
   - Project name? habit-tracker
   - Directory? ./
   - Override settings? No

5. **Production Deployment**
   ```bash
   vercel --prod
   ```

### Method 2: GitHub + Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/habit-tracker.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Configuration**
   - Framework Preset: Next.js (auto-detected)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

## Other Deployment Options

### Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and run**
   ```bash
   docker build -t habit-tracker .
   docker run -p 3000:3000 habit-tracker
   ```

### Self-Hosted (VPS)

1. **Install Node.js on server**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Clone and setup**
   ```bash
   git clone https://github.com/yourusername/habit-tracker.git
   cd habit-tracker
   npm install
   npm run build
   ```

3. **Run with PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name "habit-tracker" -- start
   pm2 save
   pm2 startup
   ```

## Environment Variables

Currently, no environment variables are required. If you migrate to a database, add:

```env
DATABASE_URL=your_database_connection_string
```

## Post-Deployment Checklist

- [ ] App loads successfully
- [ ] Can create new habits
- [ ] Can edit existing habits
- [ ] Can delete habits
- [ ] Can mark habits as complete
- [ ] Dashboard displays correctly
- [ ] Charts render properly
- [ ] Responsive on mobile
- [ ] Notifications work (HTTPS required)
- [ ] Data persists between sessions

## Important Notes

### Data Persistence

The current JSON file storage has limitations in production:

1. **Vercel Serverless**: File writes are temporary (lost on redeployment)
2. **Multiple Instances**: Data won't sync across instances
3. **Concurrent Writes**: May cause data corruption

### Recommended for Production

Migrate to a database for production use:

**Option 1: Vercel Postgres**
```bash
npm install @vercel/postgres
```

**Option 2: MongoDB Atlas**
```bash
npm install mongodb
```

**Option 3: Supabase**
```bash
npm install @supabase/supabase-js
```

### HTTPS for Notifications

Browser notifications require HTTPS. Vercel provides this automatically.

## Monitoring

### Vercel Analytics

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Error Tracking

Consider adding Sentry:
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

## Performance Optimization

Already implemented:
- ✅ Next.js automatic code splitting
- ✅ Image optimization (Next.js Image component ready)
- ✅ Static page generation where possible
- ✅ Minimal bundle size

## Custom Domain

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### DNS Configuration

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Data Not Persisting

- Check file permissions
- Verify `data` directory exists
- Consider migrating to database

### Slow Performance

- Enable Vercel Analytics
- Check bundle size: `npm run build`
- Optimize images
- Enable caching headers

## Rollback

### Vercel

1. Go to Deployments
2. Find previous working deployment
3. Click "Promote to Production"

### Manual

```bash
git revert HEAD
git push origin main
```

## Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- GitHub Issues: Create an issue in your repository

---

**Ready to deploy!** 🚀

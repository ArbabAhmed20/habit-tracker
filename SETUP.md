# Quick Setup Guide

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## First Time Setup

The app comes with seed data (4 sample habits with some completion history). This data is stored in `data/habits.json` and is automatically created on first run.

### To Start Fresh (No Seed Data)

Delete the `data/habits.json` file before running the app. It will be recreated empty.

## Testing the App

1. **View Existing Habits**: You'll see 4 sample habits on the main page
2. **Mark as Complete**: Click "Mark Done" on any habit
3. **View Dashboard**: Click the "Dashboard" tab to see charts
4. **Create New Habit**: Click "+ New Habit" button
5. **Edit Habit**: Click the pencil icon on any habit card
6. **Delete Habit**: Click the trash icon on any habit card

## Building for Production

```bash
npm run build
npm start
```

## Deploying to Vercel

### Option 1: Using Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

## Important Notes

- The JSON file storage works great for development and small-scale use
- For production with multiple users, consider migrating to a database:
  - Vercel Postgres
  - MongoDB Atlas
  - Supabase
  - PlanetScale

## Troubleshooting

### Port Already in Use
If port 3000 is busy, run:
```bash
npm run dev -- -p 3001
```

### Build Errors
Clear Next.js cache:
```bash
rm -rf .next
npm run build
```

### Data Not Persisting
Check that the `data` directory exists and has write permissions.

## Browser Notifications

To test notifications:
1. Allow notifications when prompted
2. The app will show a test notification
3. In production, you can schedule reminders using a service worker

## Support

For issues or questions, check the main README.md file.

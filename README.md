# Habit Tracker

A modern, responsive habit tracking application built with Next.js, TypeScript, and TailwindCSS.

## Features

- ✅ Create, edit, and delete habits
- 📊 Track daily/weekly progress with visual indicators
- 🔥 Streak tracking to maintain consistency
- 📈 Dashboard with charts showing completion trends
- 💾 Persistent data storage using JSON file system
- 📱 Fully responsive design for mobile and desktop
- 🎨 Beautiful UI with TailwindCSS

## Tech Stack

- **Frontend**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **Data Storage**: JSON file system
- **Date Utilities**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd habit-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a Habit

1. Click the "+ New Habit" button
2. Fill in the habit details:
   - Name (required)
   - Description (optional)
   - Frequency (daily/weekly)
   - Color (for visual identification)
3. Click "Create"

### Tracking Progress

- Click "Mark Done" on any habit card to log completion for today
- The button turns green when completed
- Streak counter updates automatically

### Viewing Analytics

1. Click the "Dashboard" tab
2. View:
   - Total active habits
   - Total completions
   - Average completions per day
   - 7-day completion trend (line chart)
   - Habit performance comparison (bar chart)

### Editing/Deleting Habits

- Click the edit icon (pencil) to modify a habit
- Click the delete icon (trash) to remove a habit
- Deleting a habit also removes all its completion history

## Project Structure

```
habit-tracker/
├── app/
│   ├── api/
│   │   ├── habits/
│   │   │   ├── route.ts          # GET, POST habits
│   │   │   └── [id]/route.ts     # PUT, DELETE specific habit
│   │   └── completions/
│   │       └── route.ts          # GET, POST completions
│   ├── page.tsx                  # Main page component
│   └── layout.tsx                # Root layout
├── components/
│   ├── HabitCard.tsx             # Individual habit display
│   ├── HabitForm.tsx             # Create/edit habit form
│   └── Dashboard.tsx             # Analytics dashboard
├── lib/
│   ├── db.ts                     # Database operations
│   └── utils.ts                  # Helper functions
├── data/
│   └── habits.json               # Data storage (auto-created)
└── README.md
```

## Data Storage

The app uses a simple JSON file (`data/habits.json`) for data persistence. This file is automatically created on first run with seed data.

### Data Schema

**Habit:**
```typescript
{
  id: string;
  name: string;
  description: string;
  frequency: 'daily' | 'weekly';
  createdAt: string;
  color: string;
}
```

**Completion:**
```typescript
{
  habitId: string;
  date: string;        // YYYY-MM-DD format
  completed: boolean;
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy with default settings

Note: The JSON file storage works in development but for production, consider using a database like:
- Vercel Postgres
- MongoDB Atlas
- Supabase
- PlanetScale

### Environment Variables

No environment variables required for basic functionality.

## Future Enhancements

- 🔔 Browser notifications for habit reminders
- 👤 User authentication and multi-user support
- ☁️ Cloud database integration
- 📅 Calendar view for habit history
- 🏆 Achievements and badges
- 📤 Export data to CSV
- 🌙 Dark mode toggle

## License

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

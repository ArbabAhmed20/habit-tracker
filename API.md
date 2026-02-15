# API Documentation

## Base URL
`http://localhost:3000/api`

## Endpoints

### Habits

#### GET /api/habits
Get all habits.

**Response:**
```json
[
  {
    "id": "1",
    "name": "Morning Exercise",
    "description": "30 minutes of cardio",
    "frequency": "daily",
    "createdAt": "2026-02-01T08:00:00.000Z",
    "color": "#10b981"
  }
]
```

#### POST /api/habits
Create a new habit.

**Request Body:**
```json
{
  "name": "Read Books",
  "description": "Read 20 pages daily",
  "frequency": "daily",
  "color": "#3b82f6"
}
```

**Response:**
```json
{
  "id": "1234567890",
  "name": "Read Books",
  "description": "Read 20 pages daily",
  "frequency": "daily",
  "createdAt": "2026-02-15T10:30:00.000Z",
  "color": "#3b82f6"
}
```

#### PUT /api/habits/[id]
Update an existing habit.

**Request Body:**
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "frequency": "weekly",
  "color": "#f59e0b"
}
```

**Response:**
```json
{
  "id": "1",
  "name": "Updated Name",
  "description": "Updated description",
  "frequency": "weekly",
  "createdAt": "2026-02-01T08:00:00.000Z",
  "color": "#f59e0b"
}
```

#### DELETE /api/habits/[id]
Delete a habit and all its completions.

**Response:**
```json
{
  "success": true
}
```

### Completions

#### GET /api/completions
Get all habit completions.

**Response:**
```json
[
  {
    "habitId": "1",
    "date": "2026-02-15",
    "completed": true
  },
  {
    "habitId": "2",
    "date": "2026-02-15",
    "completed": false
  }
]
```

#### POST /api/completions
Create or update a habit completion.

**Request Body:**
```json
{
  "habitId": "1",
  "date": "2026-02-15",
  "completed": true
}
```

**Response:**
```json
{
  "success": true
}
```

## Data Types

### Habit
```typescript
interface Habit {
  id: string;              // Unique identifier
  name: string;            // Habit name
  description: string;     // Optional description
  frequency: 'daily' | 'weekly';  // How often to track
  createdAt: string;       // ISO 8601 timestamp
  color: string;           // Hex color code
}
```

### HabitCompletion
```typescript
interface HabitCompletion {
  habitId: string;         // Reference to habit
  date: string;            // YYYY-MM-DD format
  completed: boolean;      // Completion status
}
```

## Error Responses

### 404 Not Found
```json
{
  "error": "Habit not found"
}
```

### 400 Bad Request
```json
{
  "error": "Invalid request body"
}
```

## Notes

- All dates are in `YYYY-MM-DD` format
- Timestamps use ISO 8601 format
- IDs are generated using `Date.now().toString()`
- Deleting a habit cascades to delete all its completions
- Updating a completion with the same habitId and date will toggle its status

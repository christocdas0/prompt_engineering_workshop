# Todo Application

A full-stack todo application built with React 18 + TypeScript on the frontend and Node.js + Express on the backend.

## Features

- ✅ Create, Read, Update, Delete (CRUD) todos
- ✅ Todo properties: title, description, priority, due date, completion status
- ✅ Priority levels: Low, Medium, High (with color-coded badges)
- ✅ Due dates in DD-MM-YYYY format with overdue indicators
- ✅ Filter todos by: All, Active, Completed
- ✅ Form validation (title required, max lengths enforced)
- ✅ Responsive design (mobile-first)
- ✅ Toast notifications for user feedback
- ✅ Clean architecture with separation of concerns

## Tech Stack

### Frontend
- **React 18.3** - UI library with hooks
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS
- **Custom hooks** - State management

### Backend
- **Node.js 20+** - Runtime
- **Express 4** - Web framework
- **ES Modules** - Modern JavaScript
- **Clean Architecture** - Layered design (Controllers → Services → Repositories)

## Project Structure

```
prompt_engineering_workshop/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request/response handling
│   │   ├── services/       # Business logic
│   │   ├── repositories/   # Data access layer
│   │   ├── models/         # Data models and validation
│   │   ├── routes/         # API routes
│   │   └── index.js        # Server entry point
│   ├── tests/              # Backend tests
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/     # React components
    │   ├── hooks/          # Custom React hooks
    │   ├── services/       # API client
    │   ├── types/          # TypeScript types
    │   ├── App.tsx         # Main app component
    │   └── main.tsx        # Entry point
    ├── public/
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd prompt_engineering_workshop
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

You need to run both the backend and frontend servers.

#### Option 1: Run in separate terminals

**Terminal 1 - Backend (Port 5000):**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend (Port 3001):**
```bash
cd frontend
npm run dev
```

#### Option 2: Run with PowerShell

```powershell
# Start backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"

# Start frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"
```

### Access the Application

- **Frontend:** http://localhost:3001
- **Backend API:** http://localhost:5000
- **API Health Check:** http://localhost:5000/health

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos (sorted by newest first) |
| POST | `/api/todos` | Create a new todo |
| GET | `/api/todos/:id` | Get a single todo by ID |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

### Sample API Request

**Create Todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the todo app implementation",
    "priority": "high",
    "dueDate": "25-11-2025",
    "completed": false
  }'
```

## Data Model

### Todo Object

```typescript
{
  id: string;              // UUID
  title: string;           // Required, max 200 chars
  description: string;     // Optional, max 1000 chars
  completed: boolean;      // Default: false
  priority: 'low' | 'medium' | 'high';  // Default: 'medium'
  dueDate: string | null;  // DD-MM-YYYY format
  createdAt: string;       // ISO timestamp
  updatedAt: string;       // ISO timestamp
}
```

## Development

### Backend Development

```bash
cd backend

# Run development server with auto-reload
npm run dev

# Run tests
npm test

# Start production server
npm start
```

### Frontend Development

```bash
cd frontend

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test
```

## Testing

Backend tests use Vitest. Frontend tests use Vitest + React Testing Library.

```bash
# Run backend tests
cd backend && npm test

# Run frontend tests
cd frontend && npm test
```

## Configuration

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

### Frontend (vite.config.ts)
- Port: 3001
- API Base URL: http://localhost:5000/api

## Features Explained

### Priority Levels
- **Low** - Green badge
- **Medium** - Yellow badge
- **High** - Red badge

### Filtering
- **All** - Show all todos
- **Active** - Show incomplete todos only
- **Completed** - Show completed todos only

### Date Format
- Uses DD-MM-YYYY format
- Shows "⚠️ Due: DD-MM-YYYY" for overdue incomplete todos

### Validation
- Title: Required, 1-200 characters
- Description: Optional, max 1000 characters
- Priority: Must be low, medium, or high
- Due Date: Must match DD-MM-YYYY format (if provided)

## Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Ensure Node.js 20+ is installed
- Try `npm install` again

### Frontend won't connect to backend
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Ensure API base URL is correct in `frontend/src/services/api.ts`

### TypeScript errors
- Run `npm install` in frontend directory
- Check `tsconfig.json` settings
- Restart VS Code TypeScript server

## Future Enhancements

- [ ] Persist data to database (MongoDB/PostgreSQL)
- [ ] User authentication
- [ ] Tags and categories
- [ ] Search functionality
- [ ] Drag-and-drop reordering
- [ ] Dark mode
- [ ] Export/import todos

## License

MIT

## Authors

Built as a demonstration of modern React + Node.js best practices.

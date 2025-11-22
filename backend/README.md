# Backend - Todo API

RESTful API for the Todo application built with Node.js and Express.

## Architecture

This backend follows **Clean Architecture** principles with clear separation of concerns:

```
Controllers → Services → Repositories → Models
```

- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic
- **Repositories**: Manage data access
- **Models**: Define data structure and validation

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Get All Todos
```http
GET /api/todos
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Example Todo",
      "description": "This is a test",
      "completed": false,
      "priority": "medium",
      "dueDate": "25-11-2025",
      "createdAt": "2025-11-22T10:00:00.000Z",
      "updatedAt": "2025-11-22T10:00:00.000Z"
    }
  ]
}
```

#### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "title": "New Todo",
  "description": "Optional description",
  "priority": "high",
  "dueDate": "25-11-2025"
}
```

**Validation Rules:**
- `title`: Required, max 200 characters
- `description`: Optional, max 1000 characters
- `priority`: Must be 'low', 'medium', or 'high'
- `dueDate`: Must match DD-MM-YYYY format (optional)

#### Update Todo
```http
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
```

### Error Responses

```json
{
  "success": false,
  "error": "Error message",
  "errors": ["Detailed error 1", "Detailed error 2"]
}
```

## Running the Server

```bash
# Install dependencies
npm install

# Development mode (auto-reload)
npm run dev

# Production mode
npm start

# Run tests
npm test
```

## Environment Variables

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
```

## Data Storage

Currently using **in-memory storage** (data is lost on server restart).

To add persistence:
1. Replace `repositories/todoRepository.js` with database implementation
2. Keep the same interface for compatibility
3. No changes needed in services or controllers

## Testing

Run tests with:

```bash
npm test
```

Tests cover:
- Todo model validation
- Repository CRUD operations
- Service business logic
- Controller request handling

## Dependencies

- `express` - Web framework
- `cors` - CORS middleware
- `vitest` - Testing framework (dev)

## Code Structure

```
src/
├── controllers/
│   └── todoController.js     # HTTP request handlers
├── services/
│   └── todoService.js        # Business logic
├── repositories/
│   └── todoRepository.js     # Data access
├── models/
│   └── todo.js               # Data model & validation
├── routes/
│   └── todoRoutes.js         # Route definitions
└── index.js                  # Server setup

tests/
└── *.test.js                 # Test files
```

## Notes

- Uses ES Modules (`"type": "module"` in package.json)
- Todos are sorted by `createdAt` descending (newest first)
- All IDs are UUIDs
- CORS is enabled for local development

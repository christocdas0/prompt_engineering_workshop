# Frontend - Todo App

React 18 + TypeScript frontend for the Todo application.

## Features

- Modern React 18 with functional components and hooks
- TypeScript for type safety
- TailwindCSS for styling
- Custom hooks for state management
- Responsive mobile-first design
- Form validation
- Toast notifications
- Filter todos by status

## Tech Stack

- **React 18.3** - Latest React with concurrent features
- **TypeScript** - Static typing
- **Vite** - Fast build tool and dev server
- **TailwindCSS 3** - Utility-first CSS framework
- **Vitest** - Testing framework
- **React Testing Library** - Component testing

## Project Structure

```
src/
├── components/
│   ├── TodoForm.tsx          # Create/edit form
│   ├── TodoItem.tsx          # Single todo display
│   ├── TodoList.tsx          # List with filtering
│   └── Toast.tsx             # Notification component
├── hooks/
│   └── useTodos.ts           # Custom hook for CRUD operations
├── services/
│   └── api.ts                # API client
├── types/
│   └── todo.ts               # TypeScript interfaces
├── App.tsx                   # Main app component
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## Components

### App.tsx
Main application component that orchestrates all functionality.

### TodoForm
Reusable form for creating and editing todos.
- Controlled inputs
- Client-side validation
- Character counters
- Error messages

### TodoItem
Displays a single todo with:
- Checkbox for completion
- Priority badge (color-coded)
- Due date (with overdue indicator)
- Edit/Delete buttons
- Strikethrough for completed items

### TodoList
Container for all todos with:
- Filter tabs (All, Active, Completed)
- Empty state messages
- Responsive grid layout

### Toast
Notification component for user feedback.

## Custom Hooks

### useTodos
Manages all todo state and operations:

```typescript
const {
  todos,         // Array of todos
  loading,       // Loading state
  error,         // Error message
  createTodo,    // Create function
  updateTodo,    // Update function
  deleteTodo,    // Delete function
  toggleTodo,    // Toggle completion
  refreshTodos   // Refresh from API
} = useTodos();
```

## Running the App

```bash
# Install dependencies
npm install

# Start development server (port 3001)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test
```

## Configuration

### Vite Config (vite.config.ts)
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001
  }
})
```

### TailwindCSS (tailwind.config.js)
Custom color palette and content paths configured.

### TypeScript (tsconfig.json)
Strict mode enabled with modern ES2020 target.

## API Integration

The frontend communicates with the backend via REST API:

```typescript
// Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// API functions
fetchTodos()
createTodo(data)
updateTodo(id, updates)
deleteTodo(id)
```

## Styling

TailwindCSS utility classes are used throughout:

```tsx
<button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
  Click me
</button>
```

### Priority Colors
- **Low**: Green (`bg-green-100 text-green-800`)
- **Medium**: Yellow (`bg-yellow-100 text-yellow-800`)
- **High**: Red (`bg-red-100 text-red-800`)

## Form Validation

Client-side validation rules:
- Title: Required, 1-200 characters
- Description: Max 1000 characters
- Due date: Must match DD-MM-YYYY format
- Priority: Must be low, medium, or high

## State Management

Uses React hooks for state management:
- `useState` - Local component state
- `useEffect` - Side effects (API calls)
- `useCallback` - Memoized callbacks
- Custom `useTodos` hook - Todo operations

## Error Handling

- Try/catch blocks for all API calls
- User-friendly error messages
- Toast notifications for feedback
- Error state in UI

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus management
- Color contrast compliance

## Browser Support

Modern browsers:
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Development Tips

### Hot Module Replacement (HMR)
Vite provides instant updates without full page reload.

### TypeScript Checking
```bash
# Check types
npm run build
```

### Debugging
- Use React DevTools browser extension
- Console.log statements
- VS Code debugger with Chrome

## Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## Build for Production

```bash
# Create optimized build
npm run build

# Output in dist/ directory
# Minified, tree-shaken, optimized
```

## Troubleshooting

### Module not found errors
```bash
npm install
```

### TypeScript errors
- Check `tsconfig.json`
- Restart VS Code TypeScript server
- Clear `node_modules` and reinstall

### Styles not applying
- Check TailwindCSS config
- Verify `@tailwind` directives in `index.css`
- Clear browser cache

## Performance Optimization

- Code splitting with `React.lazy()`
- Memoization with `useCallback` and `useMemo`
- Optimized re-renders
- Small bundle size

## Future Enhancements

- [ ] Add React Query for better caching
- [ ] Implement optimistic UI updates
- [ ] Add animations with Framer Motion
- [ ] Dark mode toggle
- [ ] Keyboard shortcuts
- [ ] Drag and drop reordering

---
description: "Guidelines for writing Node.js backend code for the Todo App with Vitest testing and clean architecture"
applyTo: '**/*.js, **/*.ts, **/*.mjs, **/*.cjs'
---

# Todo App Backend Development Instructions

## Coding standards
- Use Node.js (20+) with ES modules (ESM) or TypeScript based on project configuration
- Prefer the built-in Node.js modules and avoid unnecessary external dependencies
- If additional libraries are required, always confirm with the user before adding them
- Use async/await for all asynchronous operations
- Use node:fs/promises, node:crypto, and other modern native modules
- Never use null; use undefined for optional or missing values
- Follow clean architecture principles:
  routes/ → HTTP route definitions
  controllers/ → request/response handling
  services/ → business logic
  repositories/ → data access (memory, file, or database)
  models/ → schema definitions or types
- Prefer pure functions for business logic
- Use descriptive variable names
- Ensure API responses follow a consistent structure:
  {
    success: boolean,
    data: any,
    error?: string
  }

## Project Structure
src/
  routes/
  controllers/
  services/
  repositories/
  models/
  utils/
  index.js
tests/
package.json

## API Guidelines
- Follow RESTful API design
- All responses must be JSON
- Use appropriate HTTP status codes:
  200 success
  201 created
  400 invalid input
  404 not found
  500 internal error
- Validate input using a schema validator (only if approved)
- Do not leak internal stack traces
- Generate IDs server-side (crypto.randomUUID)

## Todo Model
id: string
title: string
description?: string
completed: boolean
priority: "low" | "medium" | "high"
dueDate?: string
createdAt: string
updatedAt: string

## Business Logic Guidelines
- All todo operations go through the service layer
- Repositories must be storage-agnostic
- Use pure functions for transformations
- Never mutate input objects
- Use ISO strings for all dates

## Error Handling
- Throw errors in services
- Catch and normalize errors in controllers
- Convert errors to:
  { success: false, error: "message" }
- Avoid leaking stack traces
- Use user-friendly error messages

## Logging
- Use console.log and console.error only
- Never log sensitive data
- Log minimal context for errors:
  timestamp
  action
  error message

## Testing (Vitest)
- Use Vitest for all tests
- Test:
  services
  repositories
  utilities
- Do not unit-test controllers or routes directly
- Use integration tests for route coverage
- Test edge cases:
  invalid input
  missing fields
  non-existing todo operations
- Never modify implementation to make testing easier

## Documentation
- Update README.md when:
  adding endpoints
  changing API formats
  updating project structure
  modifying environment variables
- Maintain API reference and examples

## Environment Variables
- Store config in .env
- Required:
  PORT
  DATABASE_URL (optional)
  NODE_ENV
- Validate environment variables at startup

## User interactions
- Ask questions when requirements are unclear
- Confirm:
  database choice
  validation library usage
  authentication needs
  rate limiting needs
  conflict resolution behavior
- Never assume implementation details; always clarify

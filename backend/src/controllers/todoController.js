import * as todoService from '../services/todoService.js';

/**
 * Get all todos
 * GET /api/todos
 */
export async function getAllTodos(req, res, next) {
  try {
    const todos = todoService.getAllTodos();
    res.json({ success: true, data: todos });
  } catch (error) {
    next(error);
  }
}

/**
 * Get a single todo by ID
 * GET /api/todos/:id
 */
export async function getTodoById(req, res, next) {
  try {
    const { id } = req.params;
    const todo = todoService.getTodoById(id);
    res.json({ success: true, data: todo });
  } catch (error) {
    next(error);
  }
}

/**
 * Create a new todo
 * POST /api/todos
 */
export async function createTodo(req, res, next) {
  try {
    const todoData = req.body;
    const newTodo = todoService.createTodo(todoData);
    res.status(201).json({ success: true, data: newTodo });
  } catch (error) {
    next(error);
  }
}

/**
 * Update an existing todo
 * PUT /api/todos/:id
 */
export async function updateTodo(req, res, next) {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedTodo = todoService.updateTodo(id, updates);
    res.json({ success: true, data: updatedTodo });
  } catch (error) {
    next(error);
  }
}

/**
 * Delete a todo
 * DELETE /api/todos/:id
 */
export async function deleteTodo(req, res, next) {
  try {
    const { id } = req.params;
    todoService.deleteTodo(id);
    res.json({ success: true, message: 'Todo deleted successfully' });
  } catch (error) {
    next(error);
  }
}

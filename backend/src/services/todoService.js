import * as todoRepository from '../repositories/todoRepository.js';
import { createTodoModel, updateTodoModel, validateTodo } from '../models/todo.js';

/**
 * Get all todos sorted by creation date (newest first)
 * @returns {Array} Sorted todos
 */
export function getAllTodos() {
  const todos = todoRepository.findAll();
  
  // Sort by createdAt descending (newest first)
  return todos.sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
}

/**
 * Get a single todo by ID
 * @param {string} id - Todo ID
 * @returns {Object} Todo object
 * @throws {Error} If todo not found
 */
export function getTodoById(id) {
  const todo = todoRepository.findById(id);
  
  if (!todo) {
    const error = new Error('Todo not found');
    error.statusCode = 404;
    throw error;
  }
  
  return todo;
}

/**
 * Create a new todo
 * @param {Object} todoData - Todo data
 * @returns {Object} Created todo
 * @throws {Error} If validation fails
 */
export function createTodo(todoData) {
  // Validate input
  const validation = validateTodo(todoData);
  
  if (!validation.valid) {
    const error = new Error(validation.errors.join(', '));
    error.statusCode = 400;
    error.errors = validation.errors;
    throw error;
  }
  
  // Create todo model
  const newTodo = createTodoModel(todoData);
  
  // Save to repository
  return todoRepository.create(newTodo);
}

/**
 * Update an existing todo
 * @param {string} id - Todo ID
 * @param {Object} updates - Updates to apply
 * @returns {Object} Updated todo
 * @throws {Error} If todo not found or validation fails
 */
export function updateTodo(id, updates) {
  // Check if todo exists
  const existingTodo = todoRepository.findById(id);
  
  if (!existingTodo) {
    const error = new Error('Todo not found');
    error.statusCode = 404;
    throw error;
  }
  
  // Validate updates
  const validation = validateTodo(updates, true);
  
  if (!validation.valid) {
    const error = new Error(validation.errors.join(', '));
    error.statusCode = 400;
    error.errors = validation.errors;
    throw error;
  }
  
  // Update todo model
  const updatedTodo = updateTodoModel(existingTodo, updates);
  
  // Save to repository
  return todoRepository.update(id, updatedTodo);
}

/**
 * Delete a todo
 * @param {string} id - Todo ID
 * @returns {void}
 * @throws {Error} If todo not found
 */
export function deleteTodo(id) {
  const deleted = todoRepository.remove(id);
  
  if (!deleted) {
    const error = new Error('Todo not found');
    error.statusCode = 404;
    throw error;
  }
}

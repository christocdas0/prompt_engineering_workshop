/**
 * In-memory Todo Repository
 * Manages todo data storage and retrieval
 */

// In-memory storage (will be replaced by localStorage on frontend)
let todos = [];

/**
 * Get all todos
 * @returns {Array} All todos
 */
export function findAll() {
  return [...todos];
}

/**
 * Find a todo by ID
 * @param {string} id - Todo ID
 * @returns {Object|null} Todo object or null if not found
 */
export function findById(id) {
  return todos.find(todo => todo.id === id) || null;
}

/**
 * Create a new todo
 * @param {Object} todoData - Todo data
 * @returns {Object} Created todo
 */
export function create(todoData) {
  todos.push(todoData);
  return todoData;
}

/**
 * Update an existing todo
 * @param {string} id - Todo ID
 * @param {Object} updatedTodo - Updated todo data
 * @returns {Object|null} Updated todo or null if not found
 */
export function update(id, updatedTodo) {
  const index = todos.findIndex(todo => todo.id === id);
  
  if (index === -1) {
    return null;
  }
  
  todos[index] = updatedTodo;
  return updatedTodo;
}

/**
 * Delete a todo
 * @param {string} id - Todo ID
 * @returns {boolean} True if deleted, false if not found
 */
export function remove(id) {
  const index = todos.findIndex(todo => todo.id === id);
  
  if (index === -1) {
    return false;
  }
  
  todos.splice(index, 1);
  return true;
}

/**
 * Clear all todos (useful for testing)
 */
export function clearAll() {
  todos = [];
}

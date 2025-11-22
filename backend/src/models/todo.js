import crypto from 'crypto';

/**
 * Create a new Todo model instance
 * @param {Object} data - Todo data
 * @param {string} data.title - Todo title (required, max 200 chars)
 * @param {string} [data.description] - Todo description (optional, max 1000 chars)
 * @param {boolean} [data.completed] - Completion status (default: false)
 * @param {string} [data.priority] - Priority level: 'low' | 'medium' | 'high' (default: 'medium')
 * @param {string} [data.dueDate] - Due date in DD-MM-YYYY format (optional)
 * @returns {Object} Todo object
 */
export function createTodoModel(data) {
  const now = new Date().toISOString();
  
  return {
    id: crypto.randomUUID(),
    title: data.title,
    description: data.description || '',
    completed: data.completed ?? false,
    priority: data.priority || 'medium',
    dueDate: data.dueDate || null,
    createdAt: now,
    updatedAt: now
  };
}

/**
 * Update an existing Todo with new data
 * @param {Object} existingTodo - Existing todo object
 * @param {Object} updates - Updates to apply
 * @returns {Object} Updated todo object
 */
export function updateTodoModel(existingTodo, updates) {
  return {
    ...existingTodo,
    ...updates,
    id: existingTodo.id, // Ensure ID cannot be changed
    createdAt: existingTodo.createdAt, // Preserve creation date
    updatedAt: new Date().toISOString()
  };
}

/**
 * Validate todo data
 * @param {Object} data - Todo data to validate
 * @param {boolean} isUpdate - Whether this is an update operation
 * @returns {Object} Validation result { valid: boolean, errors: string[] }
 */
export function validateTodo(data, isUpdate = false) {
  const errors = [];

  // Title validation
  if (!isUpdate || data.title !== undefined) {
    if (!data.title || typeof data.title !== 'string') {
      errors.push('Title is required and must be a string');
    } else if (data.title.trim().length === 0) {
      errors.push('Title cannot be empty');
    } else if (data.title.length > 200) {
      errors.push('Title must not exceed 200 characters');
    }
  }

  // Description validation
  if (data.description !== undefined && data.description !== null) {
    if (typeof data.description !== 'string') {
      errors.push('Description must be a string');
    } else if (data.description.length > 1000) {
      errors.push('Description must not exceed 1000 characters');
    }
  }

  // Priority validation
  if (data.priority !== undefined) {
    const validPriorities = ['low', 'medium', 'high'];
    if (!validPriorities.includes(data.priority)) {
      errors.push('Priority must be one of: low, medium, high');
    }
  }

  // Completed validation
  if (data.completed !== undefined && typeof data.completed !== 'boolean') {
    errors.push('Completed must be a boolean');
  }

  // Due date validation (basic format check for DD-MM-YYYY)
  if (data.dueDate !== undefined && data.dueDate !== null) {
    if (typeof data.dueDate !== 'string') {
      errors.push('Due date must be a string');
    } else {
      const datePattern = /^\d{2}-\d{2}-\d{4}$/;
      if (!datePattern.test(data.dueDate)) {
        errors.push('Due date must be in DD-MM-YYYY format');
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Todo interface representing a single todo item
 */
export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Priority levels for todos
 */
export type Priority = 'low' | 'medium' | 'high';

/**
 * Form data for creating/updating todos (without server-generated fields)
 */
export type TodoFormData = Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Filter options for todo list
 */
export type TodoFilter = 'all' | 'active' | 'completed';

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  errors?: string[];
}

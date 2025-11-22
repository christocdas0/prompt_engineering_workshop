import type { Todo, TodoFormData, ApiResponse } from '../types/todo';

const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Fetch all todos from the API
 */
export async function fetchTodos(): Promise<Todo[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: ApiResponse<Todo[]> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.error || 'Failed to fetch todos');
    }
    
    return result.data;
  } catch (error) {
    console.error('Error fetching todos:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to connect to server');
  }
}

/**
 * Create a new todo
 */
export async function createTodo(todoData: TodoFormData): Promise<Todo> {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    });
    
    const result: ApiResponse<Todo> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Failed to create todo');
    }
    
    if (!result.data) {
      throw new Error('No data returned from server');
    }
    
    return result.data;
  } catch (error) {
    console.error('Error creating todo:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to create todo');
  }
}

/**
 * Update an existing todo
 */
export async function updateTodo(id: string, updates: Partial<TodoFormData>): Promise<Todo> {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });
    
    const result: ApiResponse<Todo> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Failed to update todo');
    }
    
    if (!result.data) {
      throw new Error('No data returned from server');
    }
    
    return result.data;
  } catch (error) {
    console.error('Error updating todo:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to update todo');
  }
}

/**
 * Delete a todo
 */
export async function deleteTodo(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    
    const result: ApiResponse<void> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Failed to delete todo');
    }
  } catch (error) {
    console.error('Error deleting todo:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to delete todo');
  }
}

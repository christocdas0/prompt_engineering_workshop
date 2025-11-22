import { describe, it, expect, beforeEach } from 'vitest';
import * as todoService from '../src/services/todoService.js';
import * as todoRepository from '../src/repositories/todoRepository.js';

describe('Todo Service', () => {
  beforeEach(() => {
    // Clear all todos before each test
    todoRepository.clearAll();
  });

  describe('createTodo', () => {
    it('should create a todo with valid data', () => {
      const todoData = {
        title: 'Test Todo',
        description: 'This is a test',
        priority: 'high',
        dueDate: '25-11-2025'
      };

      const result = todoService.createTodo(todoData);

      expect(result).toBeDefined();
      expect(result.id).toBeDefined();
      expect(result.title).toBe('Test Todo');
      expect(result.description).toBe('This is a test');
      expect(result.priority).toBe('high');
      expect(result.dueDate).toBe('25-11-2025');
      expect(result.completed).toBe(false);
    });

    it('should throw error if title is missing', () => {
      const todoData = {
        description: 'No title',
        priority: 'low'
      };

      expect(() => todoService.createTodo(todoData)).toThrow();
    });

    it('should throw error if title exceeds 200 characters', () => {
      const todoData = {
        title: 'a'.repeat(201),
        priority: 'medium'
      };

      expect(() => todoService.createTodo(todoData)).toThrow('Title must not exceed 200 characters');
    });

    it('should throw error if description exceeds 1000 characters', () => {
      const todoData = {
        title: 'Valid title',
        description: 'a'.repeat(1001),
        priority: 'medium'
      };

      expect(() => todoService.createTodo(todoData)).toThrow('Description must not exceed 1000 characters');
    });

    it('should throw error for invalid priority', () => {
      const todoData = {
        title: 'Test',
        priority: 'invalid'
      };

      expect(() => todoService.createTodo(todoData)).toThrow('Priority must be one of: low, medium, high');
    });

    it('should throw error for invalid date format', () => {
      const todoData = {
        title: 'Test',
        dueDate: '2025-11-25' // Wrong format (YYYY-MM-DD instead of DD-MM-YYYY)
      };

      expect(() => todoService.createTodo(todoData)).toThrow('Due date must be in DD-MM-YYYY format');
    });
  });

  describe('getAllTodos', () => {
    it('should return empty array when no todos exist', () => {
      const todos = todoService.getAllTodos();
      expect(todos).toEqual([]);
    });

    it('should return todos sorted by creation date (newest first)', () => {
      const todo1 = todoService.createTodo({ title: 'First', priority: 'low' });
      const todo2 = todoService.createTodo({ title: 'Second', priority: 'medium' });
      const todo3 = todoService.createTodo({ title: 'Third', priority: 'high' });

      const todos = todoService.getAllTodos();

      expect(todos).toHaveLength(3);
      expect(todos[0].id).toBe(todo3.id); // Newest first
      expect(todos[1].id).toBe(todo2.id);
      expect(todos[2].id).toBe(todo1.id);
    });
  });

  describe('updateTodo', () => {
    it('should update an existing todo', () => {
      const todo = todoService.createTodo({ title: 'Original', priority: 'low' });
      
      const updated = todoService.updateTodo(todo.id, { 
        title: 'Updated',
        completed: true 
      });

      expect(updated.title).toBe('Updated');
      expect(updated.completed).toBe(true);
      expect(updated.id).toBe(todo.id);
    });

    it('should throw error when updating non-existent todo', () => {
      expect(() => todoService.updateTodo('non-existent-id', { title: 'Test' }))
        .toThrow('Todo not found');
    });
  });

  describe('deleteTodo', () => {
    it('should delete an existing todo', () => {
      const todo = todoService.createTodo({ title: 'To Delete', priority: 'low' });
      
      todoService.deleteTodo(todo.id);
      
      const todos = todoService.getAllTodos();
      expect(todos).toHaveLength(0);
    });

    it('should throw error when deleting non-existent todo', () => {
      expect(() => todoService.deleteTodo('non-existent-id'))
        .toThrow('Todo not found');
    });
  });

  describe('getTodoById', () => {
    it('should return todo by id', () => {
      const todo = todoService.createTodo({ title: 'Find Me', priority: 'high' });
      
      const found = todoService.getTodoById(todo.id);
      
      expect(found).toBeDefined();
      expect(found.id).toBe(todo.id);
      expect(found.title).toBe('Find Me');
    });

    it('should throw error when todo not found', () => {
      expect(() => todoService.getTodoById('non-existent-id'))
        .toThrow('Todo not found');
    });
  });
});

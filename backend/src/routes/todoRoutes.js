import express from 'express';
import * as todoController from '../controllers/todoController.js';

const router = express.Router();

// GET /api/todos - Get all todos
router.get('/', todoController.getAllTodos);

// GET /api/todos/:id - Get single todo
router.get('/:id', todoController.getTodoById);

// POST /api/todos - Create new todo
router.post('/', todoController.createTodo);

// PUT /api/todos/:id - Update todo
router.put('/:id', todoController.updateTodo);

// DELETE /api/todos/:id - Delete todo
router.delete('/:id', todoController.deleteTodo);

export default router;

import express from 'express';
import todoController from '../controllers/todo.controller';

class TodoRoute {
    public router = express.Router();

    constructor() {
        this.router.get('/todos', (req, res) => todoController.getAllTodos(req, res));
        this.router.post('/todos', (req, res) => todoController.createTodo(req, res));
        this.router.get('/todos/:id', (req, res) => todoController.getTodoById(req, res));
        this.router.put('/todos/:id', (req, res) => todoController.updateTodo(req, res));
        this.router.delete('/todos/:id', (req, res) => todoController.deleteTodo(req, res));
    }
}

export default TodoRoute;
import { Request, Response } from 'express';

class TodoController {
    private todos: any[] = [];

    getAllTodos(req: Request, res: Response) {
        try {
            res.status(200).json({
                message: 'Get all todos',
                data: this.todos
            });
        } catch (error) {
            res.status(500).json({
                message: 'Error fetching todos',
                error: error
            });
        }
    }

    getTodoById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const todo = this.todos.find(t => t.id === Number(id));
            res.status(200).json({
                message: `Get todo with id: ${id}`,
                data: todo || {}
            });
        } catch (error) {
            res.status(500).json({
                message: 'Error fetching todo',
                error: error
            });
        }
    }

    createTodo(req: Request, res: Response) {
        try {
            const { title, description } = req.body;
            const newTodo = { id: Date.now(), title, description };
            this.todos.push(newTodo);
            res.status(201).json({
                message: 'Todo created successfully',
                data: newTodo
            });
        } catch (error) {
            res.status(500).json({
                message: 'Error creating todo',
                error: error
            });
        }
    }

    updateTodo(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { title, description } = req.body;
            const index = this.todos.findIndex(t => t.id === Number(id));
            if (index !== -1) {
                this.todos[index] = { ...this.todos[index], title, description };
            }
            res.status(200).json({
                message: `Todo with id: ${id} updated successfully`,
                data: this.todos[index] || {}
            });
        } catch (error) {
            res.status(500).json({
                message: 'Error updating todo',
                error: error
            });
        }
    }

    deleteTodo(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const index = this.todos.findIndex(t => t.id === Number(id));
            let deleted = {};
            if (index !== -1) {
                deleted = this.todos.splice(index, 1)[0];
            }
            res.status(200).json({
                message: `Todo with id: ${id} deleted successfully`,
                data: deleted
            });
        } catch (error) {
            res.status(500).json({
                message: 'Error deleting todo',
                error: error
            });
        }
    }
}

export default new TodoController();

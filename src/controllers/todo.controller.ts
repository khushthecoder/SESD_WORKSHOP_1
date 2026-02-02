import { Request, Response } from 'express';

class TodoController {
    private todos: any[] = [];

    // Helper for validation
    private validate(title: string) {
        if (!title || title.trim().length === 0) {
            throw new Error('Title is required');
        }
    }

    getAllTodos(req: Request, res: Response) {
        try {
            let { search, status, sortBy, order, page, limit } = req.query;
            let filteredTodos = [...this.todos];

            // 1. Search
            if (search) {
                filteredTodos = filteredTodos.filter(t =>
                    t.title.toLowerCase().includes(String(search).toLowerCase())
                );
            }

            // 2. Filter by status (optional)
            if (status) {
                filteredTodos = filteredTodos.filter(t => t.status === status);
            }

            // 3. Sorting
            if (sortBy) {
                const sortKey = String(sortBy);
                const sortOrder = order === 'desc' ? -1 : 1;
                filteredTodos.sort((a, b) => {
                    if (a[sortKey] < b[sortKey]) return -1 * sortOrder;
                    if (a[sortKey] > b[sortKey]) return 1 * sortOrder;
                    return 0;
                });
            }

            // 4. Pagination
            const p = Number(page) || 1;
            const l = Number(limit) || 10;
            const startIndex = (p - 1) * l;
            const paginatedTodos = filteredTodos.slice(startIndex, startIndex + l);

            res.status(200).json({
                message: 'Fetched todos successfully',
                total: filteredTodos.length,
                page: p,
                limit: l,
                data: paginatedTodos
            });
        } catch (error: any) {
            res.status(500).json({
                message: 'Error fetching todos',
                error: error.message || error
            });
        }
    }

    getTodoById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const todo = this.todos.find(t => t.id === Number(id));

            if (!todo) {
                return res.status(404).json({ message: 'Todo not found' });
            }

            res.status(200).json({
                message: `Get todo with id: ${id}`,
                data: todo
            });
        } catch (error: any) {
            res.status(500).json({
                message: 'Error fetching todo',
                error: error.message || error
            });
        }
    }

    createTodo(req: Request, res: Response) {
        try {
            const { title, description } = req.body;

            // Validation
            this.validate(title);

            const newTodo = {
                id: Date.now(),
                title,
                description: description || '',
                status: 'pending',
                createdAt: new Date()
            };

            this.todos.push(newTodo);
            res.status(201).json({
                message: 'Todo created successfully',
                data: newTodo
            });
        } catch (error: any) {
            res.status(400).json({
                message: 'Validation Error',
                error: error.message || error
            });
        }
    }

    updateTodo(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { title, description, status } = req.body;

            const index = this.todos.findIndex(t => t.id === Number(id));
            if (index === -1) {
                return res.status(404).json({ message: 'Todo not found' });
            }

            // Validation if title is being updated
            if (title !== undefined) this.validate(title);

            this.todos[index] = {
                ...this.todos[index],
                ...(title !== undefined && { title }),
                ...(description !== undefined && { description }),
                ...(status !== undefined && { status }),
                updatedAt: new Date()
            };

            res.status(200).json({
                message: `Todo with id: ${id} updated successfully`,
                data: this.todos[index]
            });
        } catch (error: any) {
            res.status(400).json({
                message: 'Error updating todo',
                error: error.message || error
            });
        }
    }

    deleteTodo(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const index = this.todos.findIndex(t => t.id === Number(id));

            if (index === -1) {
                return res.status(404).json({ message: 'Todo not found' });
            }

            const deleted = this.todos.splice(index, 1)[0];
            res.status(200).json({
                message: `Todo with id: ${id} deleted successfully`,
                data: deleted
            });
        } catch (error: any) {
            res.status(500).json({
                message: 'Error deleting todo',
                error: error.message || error
            });
        }
    }
}

export default new TodoController();

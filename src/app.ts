import express, { Application } from 'express';
import TodoRoute from './routes/todo.route';

class App {
    public app: Application;
    public port: number | string = 3000;
    private todoRoute: TodoRoute;

    constructor() {
        this.app = express();
        this.todoRoute = new TodoRoute();

        this.initializeMiddlewares();
        this.initializeRoutes();
    }

    private initializeMiddlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    private initializeRoutes() {
        this.app.use('/', this.todoRoute.router);
    }

    public startServer() {
        this.app.listen(this.port, () => {
            console.log(`Server is running on ${this.port}`);
        });
    }
}

export default App;
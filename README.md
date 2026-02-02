# Todo App - SESD Workshop

A simple Todo application built with Express and TypeScript following Object-Oriented Programming (OOP) principles.

## Features

- Full CRUD (Create, Read, Update, Delete) functionality.
- Search by keyword in titles.
- Filter by status.
- Sorting by different fields and orders.
- Pagination support.
- Input validation and clean error handling.

## Project Structure

- `src/server.ts`: Entry point of the application.
- `src/app.ts`: Main application class to initialize express and routes.
- `src/routes/`: Contains route definitions.
- `src/controllers/`: Contains the logic for handling requests.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run in development mode:
   ```bash
   npm run dev
   ```

3. Build the project:
   ```bash
   npm run build
   ```

4. Start the compiled server:
   ```bash
   npm start
   ```

## API Endpoints

- `GET /todos`: Fetch all todos (supports search, status, sortBy, order, page, and limit query parameters).
- `GET /todos/:id`: Fetch a single todo by ID.
- `POST /todos`: Create a new todo.
- `PUT /todos/:id`: Update an existing todo.
- `DELETE /todos/:id`: Delete a todo.

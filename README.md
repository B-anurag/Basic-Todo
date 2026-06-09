# BasicTodo

BasicTodo — minimal full-stack todo app (Express backend + React/Vite frontend).
Create, complete, and delete tasks; frontend communicates with the backend via the `/api/tasks` endpoints.

## Features
- Create tasks
- Toggle complete/incomplete
- Delete tasks
- Simple React frontend with Vite and Express backend API

## Requirements
- Node.js (16+ recommended)

## Setup
Backend:
```bash
cd Backend
npm install
# start the server
node server.js
```

Frontend:
```bash
cd Frontend
npm install
npm run dev
```

If your backend runs on a different host/port, create a `.env` file in `Frontend` with:
```
VITE_API_URL=http://localhost:3000
```

## API Endpoints
- `GET /api/tasks` — list tasks
- `POST /api/tasks/create` — create task (body: `{ title, completed }`)
- `PUT /api/tasks/:id` — update task
- `DELETE /api/tasks/:id` — delete task

## Project Structure (top-level)
- `Backend/` — Express API and models
- `Frontend/` — React + Vite app

## Notes
- `.gitignore` is already included; do not commit secret `.env` files.

## License
MIT

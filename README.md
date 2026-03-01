# Todo List App

A clean, modern Todo List application built with React and Vite. It supports creating, editing, completing, and deleting tasks with automatic persistence using `localStorage`.

## Live Demo

https://todoappsharon.netlify.app/

## Tech Stack

- React
- Vite
- JavaScript (ES6+)
- CSS

## Features

- Add tasks
- Edit tasks
- Delete tasks
- Mark complete / incomplete
- Persistent storage via `localStorage`
- Task statistics (total / done / pending)

## Project Structure

```
todo-app/
├── public/
├── src/
│   ├── components/
│   │   ├── AddTodo.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Data Persistence

Todos are saved in the browser using `localStorage`. This means:

- Refreshing the page does not remove your tasks.
- Clearing site data / storage will remove saved tasks.

## Deployment

This is a standard Vite app and can be deployed on services like Netlify or Vercel.

- Build command: `npm run build`
- Output directory: `dist`

## Future Improvements

- Filters (all / active / completed)
- Search
- Due dates and priorities
- Drag-and-drop ordering

## License

This project is available under the MIT License.


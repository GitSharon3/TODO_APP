# Todo List App

A clean, modern Todo List application built with React and Vite. This project demonstrates fundamental React concepts including components, props, state, and events.

## Features

- ✅ **Add tasks** - Quickly add new todos with an intuitive input form
- ✏️ **Edit tasks** - Click the edit button to modify existing tasks
- 🗑️ **Delete tasks** - Remove tasks you no longer need
- ✓ **Mark complete/incomplete** - Toggle task status with checkboxes
- 💾 **Local Storage** - Tasks automatically save and persist between sessions
- 📊 **Statistics** - View total, completed, and pending task counts

## Project Structure

```
todo-app/
├── src/
│   ├── components/
│   │   ├── AddTodo.jsx      # Form for adding new todos
│   │   ├── TodoItem.jsx     # Individual todo item with actions
│   │   └── TodoList.jsx     # List container for todos
│   ├── hooks/
│   │   └── useLocalStorage.js  # Custom hook for localStorage
│   ├── App.jsx              # Main app component
│   ├── App.css              # App-specific styles
│   ├── index.css            # Global styles
│   └── main.jsx             # Entry point
├── index.html               # HTML template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd todo-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Key React Concepts Demonstrated

### Components
- **Functional Components**: All components are built as functions
- **Component Composition**: App > TodoList > TodoItem hierarchy
- **Reusable Components**: Separate components for distinct UI elements

### Props
- **Data Flow**: Props pass data from parent (App) to children
- **Callback Props**: Functions passed down to handle events (onAdd, onToggle, onEdit, onDelete)
- **Prop Destructuring**: Clean syntax for accessing props

### State
- **useState Hook**: Managing local component state (input values, edit mode)
- **useLocalStorage Hook**: Custom hook extending useState for persistence
- **State Lifting**: State managed in App, passed down to children

### Events
- **Form Submission**: Handling submit events with preventDefault
- **Click Events**: Button clicks for actions
- **Change Events**: Input field updates
- **Keyboard Events**: Enter/Escape keys in edit mode

## Custom Hook: useLocalStorage

The `useLocalStorage` hook provides automatic persistence:

```javascript
const [todos, setTodos] = useLocalStorage('todos', []);
```

- Reads from localStorage on initial render
- Saves to localStorage whenever state changes
- Falls back to initial value if storage is empty or invalid

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript
- CSS Custom Properties (variables)
- Local Storage API

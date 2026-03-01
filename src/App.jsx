/**
 * Main App Component
 * 
 * Root component that orchestrates the entire Todo application.
 * Manages the global state for todos and passes callbacks to child components.
 * Uses localStorage hook for data persistence.
 */
import { useLocalStorage } from './hooks/useLocalStorage';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  // State for todos - persisted to localStorage with key 'todos'
  const [todos, setTodos] = useLocalStorage('todos', []);

  /**
   * Add a new todo to the list
   * @param {string} text - The text content of the new todo
   */
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Use timestamp as unique ID
      text: text,
      completed: false,
    };
    // Add new todo to the beginning of the array
    setTodos([newTodo, ...todos]);
  };

  /**
   * Toggle the completed status of a todo
   * @param {number} id - The ID of the todo to toggle
   */
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Edit the text of a todo
   * @param {number} id - The ID of the todo to edit
   * @param {string} newText - The new text content
   */
  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  /**
   * Delete a todo from the list
   * @param {number} id - The ID of the todo to delete
   */
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Calculate statistics for display
  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const pendingCount = totalCount - completedCount;

  return (
    <div className="app">
      <div className="container">
        {/* Header section */}
        <header className="header">
          <h1>📝 Todo List</h1>
          <p className="subtitle">Stay organized, get things done!</p>
        </header>

        {/* Stats summary */}
        {totalCount > 0 && (
          <div className="stats">
            <span className="stat-item">
              📊 Total: <strong>{totalCount}</strong>
            </span>
            <span className="stat-item">
              ✅ Done: <strong>{completedCount}</strong>
            </span>
            <span className="stat-item">
              ⏳ Pending: <strong>{pendingCount}</strong>
            </span>
          </div>
        )}

        {/* Add todo form */}
        <AddTodo onAdd={addTodo} />

        {/* Todo list */}
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;

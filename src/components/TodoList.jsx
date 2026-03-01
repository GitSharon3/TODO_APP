/**
 * TodoList Component
 * 
 * Renders a list of TodoItem components.
 * Displays a message when no todos exist.
 * 
 * Props:
 * - todos: Array of todo objects [{ id, text, completed }, ...]
 * - onToggle: Function to toggle a todo's completion status
 * - onEdit: Function to edit a todo's text
 * - onDelete: Function to delete a todo
 */
import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onEdit, onDelete }) {
  // Show message when there are no todos
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 No tasks yet! Add your first task above.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {/* Map through todos and render TodoItem for each */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;

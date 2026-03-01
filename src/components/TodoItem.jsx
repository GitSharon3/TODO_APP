/**
 * TodoItem Component
 * 
 * Displays a single todo task with options to:
 * - Mark as complete/incomplete
 * - Edit the task text
 * - Delete the task
 * 
 * Props:
 * - todo: Object containing { id, text, completed }
 * - onToggle: Function to toggle completion status
 * - onEdit: Function to save edited text
 * - onDelete: Function to delete the todo
 */
import { useState } from 'react';

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  // State to track if we're in edit mode
  const [isEditing, setIsEditing] = useState(false);
  // State to store the edited text temporarily
  const [editText, setEditText] = useState(todo.text);

  // Handle saving the edited todo
  const handleSave = () => {
    // Prevent saving empty text
    if (editText.trim() === '') return;
    onEdit(todo.id, editText.trim());
    setIsEditing(false);
  };

  // Handle canceling edit mode
  const handleCancel = () => {
    setEditText(todo.text); // Reset to original text
    setIsEditing(false);
  };

  // Handle Enter key to save
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        // Edit Mode: Show input field with save/cancel buttons
        <div className="todo-edit-mode">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="todo-edit-input"
          />
          <div className="todo-actions">
            <button 
              onClick={handleSave}
              className="btn-save"
              title="Save changes"
            >
              💾 Save
            </button>
            <button 
              onClick={handleCancel}
              className="btn-cancel"
              title="Cancel editing"
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      ) : (
        // View Mode: Show todo text with action buttons
        <div className="todo-view-mode">
          <div className="todo-content">
            {/* Checkbox to toggle completion status */}
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
              className="todo-checkbox"
            />
            {/* Todo text - clickable to toggle */}
            <span 
              className="todo-text"
              onClick={() => onToggle(todo.id)}
              title={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
            >
              {todo.text}
            </span>
          </div>
          <div className="todo-actions">
            {/* Edit button - disabled for completed todos */}
            <button 
              onClick={() => setIsEditing(true)}
              disabled={todo.completed}
              className="btn-edit"
              title={todo.completed ? 'Cannot edit completed tasks' : 'Edit task'}
            >
              ✏️ Edit
            </button>
            {/* Delete button */}
            <button 
              onClick={() => onDelete(todo.id)}
              className="btn-delete"
              title="Delete task"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default TodoItem;

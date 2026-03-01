/**
 * AddTodo Component
 * 
 * Form component for adding new todos.
 * Contains an input field and submit button.
 * 
 * Props:
 * - onAdd: Function to add a new todo (receives text string)
 */
import { useState } from 'react';

function AddTodo({ onAdd }) {
  // State to store the input value
  const [text, setText] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    
    // Only add non-empty todos
    if (text.trim() === '') return;
    
    onAdd(text.trim()); // Call parent function to add todo
    setText(''); // Clear input after adding
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="add-todo-input"
      />
      <button 
        type="submit"
        className="btn-add"
        disabled={text.trim() === ''}
      >
        ➕ Add Task
      </button>
    </form>
  );
}

export default AddTodo;

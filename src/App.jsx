import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React" },
    { id: 2, text: "Build a to-do app" }
  ]);
  const [inputValue, setInputValue] = useState('');

  // This function will run when the form is submitted
  const handleSubmit = (e) => {
    // 1. Prevent the page from reloading
    e.preventDefault();

    // 2. Don't add empty to-dos
    if (inputValue.trim() === '') return;

    // 3. Add the new to-do to our list
    setTodos([
      ...todos, // <-- This copies the *old* to-dos
      { id: Date.now(), text: inputValue } // <-- This adds the new one
    ]);

    // 4. Clear the input box
    setInputValue('');
  };

  return (
    <div>
      <h1>My To-Do App</h1>
      
      {/* Connect the event handlers */}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Add a new to-do"
          // 1. Set the value from state
          value={inputValue}
          // 2. Update the state when you type
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {/* We loop over the 'todos' state array */}
        {todos.map(todo => (
          // We must provide a unique 'key' for each item
          <li key={todo.id}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  )
}




export default App

import { useState } from 'react'
import './App.css'

function App() {
  // This is where we will put our Task State later!
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React Lists", completed: false },
    { id: 2, text: "Build a Todo App", completed: false }
  ])
  const [inputValue,setInputValue] = useState("") ;
  // the function to add a todo idtem
  const addTodo = () => {
    if(inputValue.trim() === "") return ; //nothing happens if the input is empty
    const newTodo = {
      id : Date.now(),
      text : inputValue,
      completed: false
    }
    setTodos([...todos, newTodo]) ;
    setInputValue("") ; // Clear the input field after adding a new todo
  }
  // the function to delete a todo item 
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id != id);
    setTodos(updatedTodos);
  }
  const toggleComplete = (id) => {
    const updatedTodos = todos.map(todo => {
      if(todo.id === id){
        return {...todo,completed: !todo.completed}
      }
      return todo;
    })
    setTodos(updatedTodos);
  }
  return (
    <div className="App">
      <h1>My To-Do List</h1>
      <div className="input-container">
        <input
          type="text"
          placeholder="Add a new task"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key ==="Enter" && addTodo()}
        />
        <button onClick={addTodo}>Add Task</button> 

      </div>
       {/* 2. Map through the state to display the items */}
       <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input type="checkbox" checked={todo.completed} onChange={() => toggleComplete(todo.id)} />
             {/* Replace your current <span> with this */}
<span 
  className={`todo-text ${todo.completed ? 'completed-text' : ''}`}
  onClick={() => toggleComplete(todo.id)}
>
  {todo.text}
</span>
            <button onClick={() => deleteTodo(todo.id)} style={{ color: 'red', cursor: 'pointer' }}>
              Delete
            </button>
            </li>
        ))}
       </ul>
    </div>
  )
}

export default App
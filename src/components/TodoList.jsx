import { useState } from 'react'

function TodoList() {
  const [todos, setTodos] = useState([
    'Học lập trình .NET',
    'Học lập trình Java'
  ])
  const [inputValue, setInputValue] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    setTodos([...todos, inputValue.trim()])
    setInputValue('')
  }

  const handleDelete = (indexToDelete) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete))
  }

  return (
    <div className="card todo-card">
      <h2>4. Todo List</h2>
      <div className="card-content">
        <form onSubmit={handleAdd} className="todo-form">
          <input
            type="text"
            className="input-field"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Please Input a Task..."
          />
          <button type="submit" className="btn btn-add">
            Add Todo
          </button>
        </form>
        <div className="todo-container">
          <h3>Todo List</h3>
          <ul className="todo-list">
            {todos.map((todo, index) => (
              <li key={index} className="todo-item">
                <span>{todo}</span>
                <button
                  className="btn btn-delete"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default TodoList

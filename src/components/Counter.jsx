import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h2>1. Counter</h2>
      <div className="card-content">
        <button className="btn" onClick={() => setCount(count + 1)}>
          Increment
        </button>
        <p className="result-text">Count: {count}</p>
      </div>
    </div>
  )
}

export default Counter

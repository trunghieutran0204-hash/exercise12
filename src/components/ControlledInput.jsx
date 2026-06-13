import { useState } from 'react'

function ControlledInput() {
  const [text, setText] = useState('')

  return (
    <div className="card">
      <h2>2. Controlled Input Field</h2>
      <div className="card-content">
        <input
          type="text"
          className="input-field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
        />
        <p className="result-text">Input text: {text}</p>
      </div>
    </div>
  )
}

export default ControlledInput

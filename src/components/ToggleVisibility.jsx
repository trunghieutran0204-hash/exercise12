import { useState } from 'react'

function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="card">
      <h2>3. Toggle Visibility</h2>
      <div className="card-content">
        <button className="btn" onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? 'Hide' : 'Show'}
        </button>
        {isVisible && <p className="toggle-text">Toggle me!</p>}
      </div>
    </div>
  )
}

export default ToggleVisibility

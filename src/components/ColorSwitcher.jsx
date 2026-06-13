import { useState } from 'react'

function ColorSwitcher() {
  const [color, setColor] = useState('')

  return (
    <div className="card">
      <h2>5. Color Switcher</h2>
      <div className="card-content color-switcher-content">
        <select
          className="select-field"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        >
          <option value="">Select a color</option>
          <option value="Red">Red</option>
          <option value="Blue">Blue</option>
          <option value="Green">Green</option>
          <option value="Yellow">Yellow</option>
        </select>
        {color && <div className="color-label">{color}</div>}
        <div
          className="color-preview"
          style={{ backgroundColor: color.toLowerCase() || 'transparent' }}
        ></div>
      </div>
    </div>
  )
}

export default ColorSwitcher

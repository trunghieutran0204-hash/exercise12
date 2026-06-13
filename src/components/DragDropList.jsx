import { useState } from 'react'

function DragDropList() {
  const [items, setItems] = useState([
    'Item 1',
    'Item 2',
    'Item 3',
    'Item 4',
    'Item 5'
  ])
  const [draggingItem, setDraggingItem] = useState(null)

  const handleDragStart = (e, index) => {
    setDraggingItem(index)
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    if (draggingItem === null || draggingItem === index) return
    const newItems = [...items]
    const draggedItemContent = newItems[draggingItem]
    newItems.splice(draggingItem, 1)
    newItems.splice(index, 0, draggedItemContent)
    setDraggingItem(index)
    setItems(newItems)
  }

  const handleDragEnd = () => {
    setDraggingItem(null)
  }

  return (
    <div className="card">
      <h2>7. Drag and Drop List</h2>
      <div className="card-content">
        <ul className="drag-list">
          {items.map((item, index) => (
            <li
              key={item}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`drag-item ${draggingItem === index ? 'dragging' : ''}`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default DragDropList

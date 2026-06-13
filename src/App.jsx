import Counter from './components/Counter'
import ControlledInput from './components/ControlledInput'
import ToggleVisibility from './components/ToggleVisibility'
import TodoList from './components/TodoList'
import ColorSwitcher from './components/ColorSwitcher'
import SearchFilter from './components/SearchFilter'
import DragDropList from './components/DragDropList'
import './App.css'

function App() {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Exercise 12: React Hook (useState)</h1>
        <p className="subtitle">
          Interactive demonstration of React state management with useState hook
        </p>
      </header>

      <main className="dashboard-grid">
        <Counter />
        <ControlledInput />
        <ToggleVisibility />
        <TodoList />
        <ColorSwitcher />
        <SearchFilter />
        <DragDropList />
      </main>

      <footer className="dashboard-footer">
        <p>React Hooks Practice &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App

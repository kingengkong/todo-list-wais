import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [activeDate, setActiveDate] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    const now = new Date();
    const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric' });
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      date: dateStr,
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    setTodos([newTodo, ...todos]);
    setInput('');
    setActiveDate(dateStr);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editingText } : todo
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  const formatDateLabel = (dateStr) => {
    const today = new Date();
    const taskDate = new Date(dateStr);

    if (
      today.getFullYear() === taskDate.getFullYear() &&
      today.getMonth() === taskDate.getMonth() &&
      today.getDate() === taskDate.getDate()
    ) {
      return "Hari Ini";
    } else {
      return dateStr;
    }
  };

  const uniqueDates = [...new Set(todos.map(todo => todo.date))];

  const filteredTodos = activeDate
    ? todos.filter(todo => todo.date === activeDate)
    : todos;

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>History</h2>
        <button className="all-tasks-btn" onClick={() => setActiveDate(null)}>All Tasks</button>
        <ul>
          {uniqueDates.map((date, index) => (
            <li
              key={index}
              onClick={() => setActiveDate(date)}
              className={date === activeDate ? 'active' : ''}
            >
              {formatDateLabel(date)}
            </li>
          ))}
        </ul>
      </div>
      <div className="main-content">
        <h1>To-Do List</h1>
        <form onSubmit={addTodo} className="input-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
          />
          <button type="submit">Add</button>
        </form>
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <div className="todo-item">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <div className="todo-text">
                  {editingId === todo.id ? (
                    <input
                      type="text"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onBlur={() => saveEdit(todo.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit(todo.id);
                      }}
                      autoFocus
                    />
                  ) : (
                    <span onClick={() => startEditing(todo.id, todo.text)}>
                      {todo.text}
                    </span>
                  )}
                  <small>{todo.time}</small>
                </div>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

import React, { useState, KeyboardEvent } from 'react';
import TodoItem from './TodoItem';
import { Todo } from './types';

type Filter = 'all' | 'active' | 'completed';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  // Добавление задачи
  const addTodo = () => {
    const text = inputValue.trim();
    if (!text) return; // пустые строки не добавляем

    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos(prev => [...prev, newTodo]);
    setInputValue(''); // очищаем поле
  };

  // Обработка Enter
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  // Переключение статуса
  const toggleTodo = (id: number) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Удаление
  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  // Фильтрация
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // all
  });

  // Счётчик оставшихся (невыполненных)
  const remainingCount = todos.filter(todo => !todo.completed).length;

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Список задач</h1>

      {/* Форма добавления */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Что нужно сделать?"
          style={{ flex: 1, padding: '8px 12px' }}
        />
        <button onClick={addTodo}>Добавить</button>
      </div>

      {/* Фильтры */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['all', 'active', 'completed'] as Filter[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontWeight: filter === f ? 'bold' : 'normal',
              backgroundColor: filter === f ? '#007bff' : '#f0f0f0',
              color: filter === f ? 'white' : 'black',
              border: 'none',
              padding: '6px 12px',
              borderRadius: 4,
              cursor: 'pointer',
            }}
          >
            {f === 'all' && 'Все'}
            {f === 'active' && 'Активные'}
            {f === 'completed' && 'Выполненные'}
          </button>
        ))}
      </div>

      {/* Список задач */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </ul>

      {/* Счётчик */}
      <div style={{ marginTop: 16, color: '#555' }}>
        Осталось: {remainingCount} задач
      </div>
    </div>
  );
}

export default App;
'use client';

import { useState, useEffect, useCallback } from 'react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

type FilterType = 'all' | 'active' | 'completed';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse todos:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const addTodo = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };

    setTodos(prev => [newTodo, ...prev]);
    setInput('');
  }, [input]);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  }, []);

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen py-8 px-4 sm:py-16">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Todo List
          </h1>
          <p className="text-[var(--muted)] text-sm">
            管理你的每一天
          </p>
        </header>

        {/* Input Form */}
        <form onSubmit={addTodo} className="mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="新增待辦事項..."
              className="flex-1 px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-xl 
                         text-[var(--foreground)] placeholder:text-[var(--muted)]
                         focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]
                         transition-all duration-200"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] 
                         text-white font-medium rounded-xl
                         disabled:opacity-40 disabled:cursor-not-allowed
                         transition-all duration-200 active:scale-95"
            >
              新增
            </button>
          </div>
        </form>

        {/* Filter Tabs */}
        <div className="flex gap-1 p-1 bg-[var(--card)] rounded-xl mb-6">
          {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200
                ${filter === f 
                  ? 'bg-[var(--accent)] text-white shadow-lg' 
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                }`}
            >
              {f === 'all' && `全部 (${todos.length})`}
              {f === 'active' && `進行中 (${activeCount})`}
              {f === 'completed' && `已完成 (${completedCount})`}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">
                {filter === 'completed' ? '🎉' : '📝'}
              </div>
              <p className="text-[var(--muted)]">
                {filter === 'all' && '尚無待辦事項'}
                {filter === 'active' && '太棒了！沒有進行中的任務'}
                {filter === 'completed' && '尚無已完成的任務'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo, index) => (
              <div
                key={todo.id}
                className="group flex items-center gap-3 p-4 bg-[var(--card)] hover:bg-[var(--card-hover)] 
                           border border-[var(--border)] rounded-xl transition-all duration-200
                           animate-in fade-in slide-in-from-top-2"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                {/* Checkbox */}
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                             transition-all duration-200 shrink-0
                             ${todo.completed 
                               ? 'bg-[var(--accent)] border-[var(--accent)]' 
                               : 'border-[var(--border)] hover:border-[var(--accent)]'
                             }`}
                >
                  {todo.completed && (
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>

                {/* Text */}
                <span className={`flex-1 text-[15px] transition-all duration-200 break-words
                                 ${todo.completed ? 'text-[var(--muted)] line-through' : 'text-[var(--foreground)]'}`}>
                  {todo.text}
                </span>

                {/* Delete Button */}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-2 text-[var(--muted)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10
                             rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200"
                  title="刪除"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {completedCount > 0 && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={clearCompleted}
              className="px-4 py-2 text-sm text-[var(--muted)] hover:text-[var(--danger)] 
                         hover:bg-[var(--danger)]/10 rounded-lg transition-all duration-200"
            >
              清除已完成 ({completedCount})
            </button>
          </div>
        )}

        {/* Stats */}
        {todos.length > 0 && (
          <div className="mt-8 pt-6 border-t border-[var(--border)] text-center">
            <p className="text-[var(--muted)] text-sm">
              {activeCount === 0 
                ? '🎊 所有任務已完成！' 
                : `還有 ${activeCount} 項待完成`
              }
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

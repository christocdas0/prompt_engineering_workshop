import { useState } from 'react';
import type { Todo, TodoFormData } from './types/todo';
import { useTodos } from './hooks/useTodos';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { Toast } from './components/Toast';

function App() {
  const { todos, loading, error, createTodo, updateTodo, deleteTodo, toggleTodo } = useTodos();
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
  };

  const handleCreate = async (data: TodoFormData) => {
    try {
      await createTodo(data);
      showToast('Todo created successfully!', 'success');
    } catch (err) {
      showToast('Failed to create todo', 'error');
    }
  };

  const handleUpdate = async (data: TodoFormData) => {
    if (!editingTodo) return;
    
    try {
      await updateTodo(editingTodo.id, data);
      setEditingTodo(null);
      showToast('Todo updated successfully!', 'success');
    } catch (err) {
      showToast('Failed to update todo', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id);
      showToast('Todo deleted successfully!', 'success');
    } catch (err) {
      showToast('Failed to delete todo', 'error');
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await toggleTodo(id);
    } catch (err) {
      showToast('Failed to toggle todo', 'error');
    }
  };

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    // Scroll to top to show the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📋 Todo App
          </h1>
          <p className="text-gray-600">
            Manage your tasks with priorities and due dates
          </p>
        </header>

        {/* Main Content */}
        <main>
          {/* Form */}
          {editingTodo ? (
            <TodoForm
              onSubmit={handleUpdate}
              onCancel={handleCancelEdit}
              initialData={editingTodo}
              isEditing={true}
            />
          ) : (
            <TodoForm onSubmit={handleCreate} />
          )}

          {/* Loading State */}
          {loading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading todos...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-lg mb-6">
              <p className="font-medium">Error: {error}</p>
              <p className="text-sm mt-1">Please check if the backend server is running on port 5000.</p>
            </div>
          )}

          {/* Todo List */}
          {!loading && !error && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Your Todos ({todos.length})
              </h2>
              <TodoList
                todos={todos}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-12">
          <p>Built with React 18 + TypeScript + Vite + TailwindCSS</p>
        </footer>
      </div>

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;

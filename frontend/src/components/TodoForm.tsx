import { useState } from 'react';
import type { TodoFormData, Priority } from '../types/todo';

interface TodoFormProps {
  onSubmit: (data: TodoFormData) => void;
  onCancel?: () => void;
  initialData?: Partial<TodoFormData>;
  isEditing?: boolean;
}

export function TodoForm({ onSubmit, onCancel, initialData, isEditing = false }: TodoFormProps) {
  const [formData, setFormData] = useState<TodoFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    completed: initialData?.completed || false,
    priority: initialData?.priority || 'medium',
    dueDate: initialData?.dueDate || null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Title must not exceed 200 characters';
    }

    if (formData.description.length > 1000) {
      newErrors.description = 'Description must not exceed 1000 characters';
    }

    // Validate DD-MM-YYYY format if due date is provided
    if (formData.dueDate) {
      const datePattern = /^\d{2}-\d{2}-\d{4}$/;
      if (!datePattern.test(formData.dueDate)) {
        newErrors.dueDate = 'Date must be in DD-MM-YYYY format';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
      if (!isEditing) {
        // Reset form after creating new todo
        setFormData({
          title: '',
          description: '',
          completed: false,
          priority: 'medium',
          dueDate: null,
        });
      }
    }
  };

  const handleChange = (field: keyof TodoFormData, value: string | boolean | Priority) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {isEditing ? 'Edit Todo' : 'Create New Todo'}
      </h2>

      {/* Title */}
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter todo title"
          maxLength={200}
        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
        <p className="text-gray-500 text-xs mt-1">{formData.title.length}/200 characters</p>
      </div>

      {/* Description */}
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter todo description (optional)"
          rows={3}
          maxLength={1000}
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
        <p className="text-gray-500 text-xs mt-1">{formData.description.length}/1000 characters</p>
      </div>

      {/* Priority */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
        <div className="flex gap-4">
          {(['low', 'medium', 'high'] as Priority[]).map((priority) => (
            <label key={priority} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="priority"
                value={priority}
                checked={formData.priority === priority}
                onChange={(e) => handleChange('priority', e.target.value as Priority)}
                className="mr-2"
              />
              <span className="capitalize">{priority}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Due Date */}
      <div className="mb-4">
        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
          Due Date (DD-MM-YYYY)
        </label>
        <input
          type="text"
          id="dueDate"
          value={formData.dueDate || ''}
          onChange={(e) => handleChange('dueDate', e.target.value || null)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.dueDate ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="DD-MM-YYYY"
        />
        {errors.dueDate && <p className="text-red-500 text-sm mt-1">{errors.dueDate}</p>}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-md transition-colors"
        >
          {isEditing ? 'Update Todo' : 'Add Todo'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-6 py-2 rounded-md transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

import React, { useState } from 'react';
import { X, Palette, Eye, EyeOff } from 'lucide-react';
import { useBoardsStore } from '../../stores/boards';
import { Button, Input, Label } from '@flowboard/ui';
import { CreateBoardDto } from '@flowboard/types';

interface CreateBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BOARD_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#06B6D4', // Cyan
  '#F97316', // Orange
  '#84CC16', // Lime
  '#EC4899', // Pink
  '#6B7280', // Gray
];

const CreateBoardModal: React.FC<CreateBoardModalProps> = ({ isOpen, onClose }) => {
  const { createBoard, loading } = useBoardsStore();
  const [formData, setFormData] = useState<CreateBoardDto>({
    title: '',
    description: '',
    color: BOARD_COLORS[0],
    isPublic: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      return;
    }

    try {
      await createBoard({
        ...formData,
        title: formData.title.trim(),
        description: formData.description?.trim() || undefined,
      });
      
      // Reset form and close modal
      setFormData({
        title: '',
        description: '',
        color: BOARD_COLORS[0],
        isPublic: false,
      });
      onClose();
    } catch (error) {
      // Error is handled by the store
    }
  };

  const handleClose = () => {
    if (!loading) {
      setFormData({
        title: '',
        description: '',
        color: BOARD_COLORS[0],
        isPublic: false,
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Create New Board</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            disabled={loading}
            className="p-1 h-auto"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Board Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Board Title *</Label>
            <Input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter board title..."
              maxLength={100}
              disabled={loading}
              required
            />
          </div>

          {/* Board Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Enter board description (optional)..."
              rows={3}
              maxLength={500}
              disabled={loading}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Board Color */}
          <div className="space-y-2">
            <Label>Board Color</Label>
            <div className="flex items-center space-x-2">
              <Palette className="w-4 h-4 text-neutral-500" />
              <div className="flex space-x-2">
                {BOARD_COLORS.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, color }))}
                    disabled={loading}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${
                      formData.color === color 
                        ? 'border-neutral-600 scale-110' 
                        : 'border-neutral-300 hover:border-neutral-400'
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Board Visibility */}
          <div className="space-y-2">
            <Label>Visibility</Label>
            <div className="flex items-center space-x-4">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, isPublic: false }))}
                disabled={loading}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md border transition-all ${
                  !formData.isPublic
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-neutral-300 hover:border-neutral-400'
                }`}
              >
                <EyeOff className="w-4 h-4" />
                <span>Private</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, isPublic: true }))}
                disabled={loading}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md border transition-all ${
                  formData.isPublic
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-neutral-300 hover:border-neutral-400'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>Public</span>
              </button>
            </div>
            <p className="text-xs text-neutral-500">
              {formData.isPublic 
                ? 'Anyone can view this board'
                : 'Only board members can view this board'
              }
            </p>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!formData.title.trim() || loading}
            >
              {loading ? 'Creating...' : 'Create Board'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export { CreateBoardModal };

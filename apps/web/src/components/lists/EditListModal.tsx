import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useBoardsStore } from '../../stores/boards';
import { Button, Input, Label } from '@flowboard/ui';
import { List } from '@flowboard/types';

interface EditListModalProps {
  isOpen: boolean;
  onClose: () => void;
  list: List;
}

export const EditListModal: React.FC<EditListModalProps> = ({ 
  isOpen, 
  onClose, 
  list 
}) => {
  const { updateList } = useBoardsStore();
  const [title, setTitle] = useState(list.title);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTitle(list.title);
      setError(null);
    }
  }, [isOpen, list.title]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('List title is required');
      return;
    }

    if (title.trim() === list.title) {
      onClose();
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await updateList(list.id, {
        title: title.trim(),
      });
      
      onClose();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update list';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setTitle(list.title);
      setError(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Edit List</h2>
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
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* List Title */}
          <div className="space-y-2">
            <Label htmlFor="title">List Title *</Label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter list title..."
              maxLength={100}
              disabled={loading}
              required
              autoFocus
            />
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
              disabled={!title.trim() || loading}
            >
              {loading ? 'Updating...' : 'Update List'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

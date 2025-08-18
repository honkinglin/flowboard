import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useBoardsStore } from '../../stores/boards';
import { useNotificationStore } from '../../stores/notifications';
import { Button, Input, Label } from '@flowboard/ui';
import { listsApi } from '../../api/lists';

interface CreateListModalProps {
  isOpen: boolean;
  onClose: () => void;
  boardId: string;
}

export const CreateListModal: React.FC<CreateListModalProps> = ({ 
  isOpen, 
  onClose, 
  boardId 
}) => {
  const { currentBoard, fetchBoard } = useBoardsStore();
  const { success, error: showError } = useNotificationStore();
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      return;
    }

    if (!boardId) {
      setError('Board ID is missing');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const position = currentBoard?.lists.length || 0;
      console.log('Creating list with data:', {
        title: title.trim(),
        position,
        boardId,
      });
      
      await listsApi.createList({
        title: title.trim(),
        position,
        boardId,
      });
      
      // Refresh the board to get the updated lists
      await fetchBoard(boardId);
      
      success('List Created', `List "${title.trim()}" has been created`);
      
      // Reset form and close modal
      setTitle('');
      onClose();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create list';
      setError(errorMessage);
      showError('Failed to Create List', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setTitle('');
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
          <h2 className="text-lg font-semibold text-neutral-900">Create New List</h2>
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
              {loading ? 'Creating...' : 'Create List'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

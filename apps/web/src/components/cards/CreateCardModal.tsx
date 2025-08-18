import React, { useState } from 'react';
import { X, User } from 'lucide-react';
import { useBoardsStore } from '../../stores/boards';
import { useNotificationStore } from '../../stores/notifications';
import { Button, Input, Label, DatePicker } from '@flowboard/ui';
import { cardsApi } from '../../api/cards';

interface CreateCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  listId: string;
  position: number;
}

export const CreateCardModal: React.FC<CreateCardModalProps> = ({ 
  isOpen, 
  onClose, 
  listId,
  position
}) => {
  const { currentBoard, fetchBoard } = useBoardsStore();
  const { success, error: showError } = useNotificationStore();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: undefined as Date | undefined,
    dueTime: '10:30:00',
    assigneeId: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Combine date and time
      let combinedDateTime: Date | undefined;
      if (formData.dueDate) {
        const [hours, minutes, seconds] = formData.dueTime.split(':').map(Number);
        combinedDateTime = new Date(formData.dueDate);
        combinedDateTime.setHours(hours, minutes, seconds);
      }

      await cardsApi.createCard({
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        position,
        listId,
        assigneeId: formData.assigneeId || undefined,
        dueDate: combinedDateTime,
      });
      
      // Refresh the board to get the updated cards
      if (currentBoard) {
        await fetchBoard(currentBoard.id);
      }
      
      success('Card Created', `Card "${formData.title.trim()}" has been created`);
      
      // Reset form and close modal
      setFormData({
        title: '',
        description: '',
        dueDate: undefined,
        dueTime: '10:30:00',
        assigneeId: '',
      });
      onClose();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create card';
      setError(errorMessage);
      showError('Failed to Create Card', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setFormData({
        title: '',
        description: '',
        dueDate: undefined,
        dueTime: '10:30:00',
        assigneeId: '',
      });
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
          <h2 className="text-lg font-semibold text-neutral-900">Create New Card</h2>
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

          {/* Card Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Card Title *</Label>
            <Input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter card title..."
              maxLength={200}
              disabled={loading}
              required
              autoFocus
            />
          </div>

          {/* Card Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Enter card description (optional)..."
              rows={3}
              maxLength={1000}
              disabled={loading}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Due Date and Time */}
          <div className="space-y-2">
            <Label>Due Date & Time</Label>
            <div className="flex gap-4">
              <div className="flex flex-col gap-3 flex-1">
                <Label htmlFor="date-picker" className="px-1 text-sm">
                  Date
                </Label>
                <DatePicker
                  date={formData.dueDate}
                  onDateChange={(date) => setFormData(prev => ({ ...prev, dueDate: date }))}
                  placeholder="Select date"
                  disabled={loading}
                />
              </div>
              <div className="flex flex-col gap-3 flex-1">
                <Label htmlFor="time-picker" className="px-1 text-sm">
                  Time
                </Label>
                <Input
                  type="time"
                  id="time-picker"
                  step="1"
                  value={formData.dueTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, dueTime: e.target.value }))}
                  disabled={loading}
                  className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                />
              </div>
            </div>
          </div>

          {/* Assignee */}
          {currentBoard && currentBoard.members.length > 0 && (
            <div className="space-y-2">
              <Label htmlFor="assignee">Assign To</Label>
              <div className="relative">
                <select
                  id="assignee"
                  value={formData.assigneeId}
                  onChange={(e) => setFormData(prev => ({ ...prev, assigneeId: e.target.value }))}
                  disabled={loading}
                  className="w-full pl-10 pr-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="">No assignee</option>
                  {currentBoard.members.map(member => (
                    <option key={member.id} value={member.userId}>
                      {member.user.username} ({member.user.email})
                    </option>
                  ))}
                </select>
                <User className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
          )}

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
              {loading ? 'Creating...' : 'Create Card'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

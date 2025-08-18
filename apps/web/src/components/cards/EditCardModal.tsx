import React, { useState, useEffect } from 'react';
import { X, User, CheckSquare } from 'lucide-react';
import { useBoardsStore } from '../../stores/boards';
import { Button, Input, Label, DatePicker } from '@flowboard/ui';
import { Card } from '@flowboard/types';

interface EditCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: Card;
}

export const EditCardModal: React.FC<EditCardModalProps> = ({ 
  isOpen, 
  onClose, 
  card 
}) => {
  const { updateCard } = useBoardsStore();
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description || '');
  const [dueDate, setDueDate] = useState<Date | undefined>(card.dueDate ? new Date(card.dueDate) : undefined);
  const [dueTime, setDueTime] = useState('10:30:00');
  const [isCompleted, setIsCompleted] = useState(card.isCompleted);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTitle(card.title);
      setDescription(card.description || '');
      const cardDueDate = card.dueDate ? new Date(card.dueDate) : undefined;
      setDueDate(cardDueDate);
      if (cardDueDate) {
        const hours = cardDueDate.getHours().toString().padStart(2, '0');
        const minutes = cardDueDate.getMinutes().toString().padStart(2, '0');
        const seconds = cardDueDate.getSeconds().toString().padStart(2, '0');
        setDueTime(`${hours}:${minutes}:${seconds}`);
      } else {
        setDueTime('10:30:00');
      }
      setIsCompleted(card.isCompleted);
      setError(null);
    }
  }, [isOpen, card]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Card title is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Combine date and time
      let combinedDateTime: Date | undefined;
      if (dueDate) {
        const [hours, minutes, seconds] = dueTime.split(':').map(Number);
        combinedDateTime = new Date(dueDate);
        combinedDateTime.setHours(hours, minutes, seconds);
      }

      const updateData: any = {
        title: title.trim(),
        description: description.trim() || undefined,
        isCompleted,
        dueDate: combinedDateTime ? combinedDateTime.toISOString() : null,
      };

      await updateCard(card.id, updateData);
      onClose();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update card';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setTitle(card.title);
      setDescription(card.description || '');
      const cardDueDate = card.dueDate ? new Date(card.dueDate) : undefined;
      setDueDate(cardDueDate);
      if (cardDueDate) {
        const hours = cardDueDate.getHours().toString().padStart(2, '0');
        const minutes = cardDueDate.getMinutes().toString().padStart(2, '0');
        const seconds = cardDueDate.getSeconds().toString().padStart(2, '0');
        setDueTime(`${hours}:${minutes}:${seconds}`);
      } else {
        setDueTime('10:30:00');
      }
      setIsCompleted(card.isCompleted);
      setError(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Edit Card</h2>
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
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter card title..."
              maxLength={100}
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
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter card description..."
              rows={4}
              maxLength={500}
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
                <div className="flex items-center space-x-2">
                  <DatePicker
                    date={dueDate}
                    onDateChange={setDueDate}
                    placeholder="Select date"
                    disabled={loading}
                    className="flex-1"
                  />
                  {dueDate && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setDueDate(undefined)}
                      disabled={loading}
                      className="text-red-600 hover:text-red-700"
                    >
                      Clear
                    </Button>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-3 flex-1">
                <Label htmlFor="time-picker" className="px-1 text-sm">
                  Time
                </Label>
                <Input
                  type="time"
                  id="time-picker"
                  step="1"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  disabled={loading}
                  className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                />
              </div>
            </div>
          </div>

          {/* Completion Status */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <CheckSquare className="w-4 h-4 text-neutral-500" />
              <Label htmlFor="isCompleted" className="flex items-center space-x-2 cursor-pointer">
                <input
                  id="isCompleted"
                  type="checkbox"
                  checked={isCompleted}
                  onChange={(e) => setIsCompleted(e.target.checked)}
                  disabled={loading}
                  className="w-4 h-4 text-blue-600 border-neutral-300 rounded focus:ring-blue-500"
                />
                <span>Mark as completed</span>
              </Label>
            </div>
          </div>

          {/* Assignee Info (Read-only for now) */}
          {card.assignee && (
            <div className="space-y-2">
              <Label>Assignee</Label>
              <div className="flex items-center space-x-2 p-2 bg-neutral-50 rounded-md">
                <User className="w-4 h-4 text-neutral-500" />
                <span className="text-sm text-neutral-700">{card.assignee.username}</span>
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
              disabled={!title.trim() || loading}
            >
              {loading ? 'Updating...' : 'Update Card'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

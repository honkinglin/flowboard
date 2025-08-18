import React, { useState } from 'react';
import { Calendar, MessageSquare, Paperclip, CheckSquare, User, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { Card } from '@flowboard/types';
import { 
  Button, 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@flowboard/ui';
import { useBoardsStore } from '../../stores/boards';
import { EditCardModal } from '../cards/EditCardModal';

interface KanbanCardProps {
  card: Card;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ card }) => {
  const { deleteCard } = useBoardsStore();
  const [showMenu, setShowMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDeleteCard = async () => {
    try {
      await deleteCard(card.id);
      setShowDeleteDialog(false);
      setShowMenu(false);
    } catch (error) {
      // Error is handled by the store
    }
  };
  const formatDueDate = (date: Date) => {
    const now = new Date();
    const dueDate = new Date(date);
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: `${Math.abs(diffDays)} days overdue`, className: 'text-red-600 bg-red-50' };
    } else if (diffDays === 0) {
      return { text: 'Due today', className: 'text-orange-600 bg-orange-50' };
    } else if (diffDays === 1) {
      return { text: 'Due tomorrow', className: 'text-yellow-600 bg-yellow-50' };
    } else if (diffDays <= 7) {
      return { text: `Due in ${diffDays} days`, className: 'text-blue-600 bg-blue-50' };
    } else {
      return { 
        text: dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        className: 'text-neutral-600 bg-neutral-50'
      };
    }
  };

  const getCompletedChecklistItems = () => {
    return card.checklists?.reduce((total, checklist) => {
      return total + (checklist.items?.filter(item => item.isCompleted).length || 0);
    }, 0) || 0;
  };

  const getTotalChecklistItems = () => {
    return card.checklists?.reduce((total, checklist) => {
      return total + (checklist.items?.length || 0);
    }, 0) || 0;
  };

  const dueDate = card.dueDate ? formatDueDate(card.dueDate) : null;
  const completedItems = getCompletedChecklistItems();
  const totalItems = getTotalChecklistItems();

  return (
    <div className="bg-white rounded-md shadow-sm border border-neutral-200 p-3 hover:shadow-md transition-shadow cursor-pointer group relative">
      {/* Card Menu */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-1 h-auto bg-white/80 backdrop-blur-sm"
          >
            <MoreVertical className="w-3 h-3" />
          </Button>
          
          {showMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 top-full mt-1 w-32 bg-white rounded-md shadow-lg border border-neutral-200 py-1 z-20">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowEditModal(true);
                    setShowMenu(false);
                  }}
                  className="flex items-center w-full px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  <Edit2 className="w-3 h-3 mr-2" />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDeleteDialog(true);
                    setShowMenu(false);
                  }}
                  className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3 h-3 mr-2" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      {/* Labels */}
      {card.labels && card.labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {card.labels.slice(0, 3).map(cardLabel => (
            <div
              key={cardLabel.id}
              className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: cardLabel.label.color }}
              title={cardLabel.label.name}
            >
              {cardLabel.label.name}
            </div>
          ))}
          {card.labels.length > 3 && (
            <div className="px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-200 text-neutral-600">
              +{card.labels.length - 3}
            </div>
          )}
        </div>
      )}

      {/* Card Title */}
      <h4 className="font-medium text-neutral-900 mb-2 leading-snug">
        {card.title}
      </h4>

      {/* Card Description Preview */}
      {card.description && (
        <p className="text-sm text-neutral-600 mb-2 line-clamp-2">
          {card.description}
        </p>
      )}

      {/* Card Footer */}
      <div className="flex items-center justify-between">
        {/* Left side - Due date and completion */}
        <div className="flex items-center space-x-2">
          {dueDate && (
            <div className={`flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium ${dueDate.className}`}>
              <Calendar className="w-3 h-3" />
              <span>{dueDate.text}</span>
            </div>
          )}
          
          {card.isCompleted && (
            <div className="flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium text-green-600 bg-green-50">
              <CheckSquare className="w-3 h-3" />
              <span>Done</span>
            </div>
          )}
        </div>

        {/* Right side - Attachments, comments, checklists, assignee */}
        <div className="flex items-center space-x-2">
          {totalItems > 0 && (
            <div className="flex items-center space-x-1 text-xs text-neutral-500">
              <CheckSquare className="w-3 h-3" />
              <span>{completedItems}/{totalItems}</span>
            </div>
          )}
          
          {card.attachments && card.attachments.length > 0 && (
            <div className="flex items-center space-x-1 text-xs text-neutral-500">
              <Paperclip className="w-3 h-3" />
              <span>{card.attachments.length}</span>
            </div>
          )}
          
          {card.comments && card.comments.length > 0 && (
            <div className="flex items-center space-x-1 text-xs text-neutral-500">
              <MessageSquare className="w-3 h-3" />
              <span>{card.comments.length}</span>
            </div>
          )}
          
          {card.assignee && (
            <div className="flex items-center" title={`Assigned to ${card.assignee.username}`}>
              {card.assignee.avatar ? (
                <img
                  src={card.assignee.avatar}
                  alt={card.assignee.username}
                  className="w-6 h-6 rounded-full border border-neutral-200"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-neutral-200 flex items-center justify-center">
                  <User className="w-3 h-3 text-neutral-600" />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit Card Modal */}
      <EditCardModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        card={card}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>确认删除</AlertDialogTitle>
            <AlertDialogDescription>
              你确定要删除这张卡片吗？此操作无法撤销。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteCard}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              删除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

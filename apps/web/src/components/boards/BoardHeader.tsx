import React, { useState } from 'react';
import { Edit2, Eye, EyeOff } from 'lucide-react';
import { Board } from '@flowboard/types';
import { Button } from '@flowboard/ui';
import { useBoardsStore } from '../../stores/boards';

interface BoardHeaderProps {
  board: Board;
}

export const BoardHeader: React.FC<BoardHeaderProps> = ({ board }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(board.title);
  const { updateBoard } = useBoardsStore();

  const handleSaveTitle = async () => {
    if (title.trim() && title !== board.title) {
      try {
        await updateBoard(board.id, { title: title.trim() });
        setIsEditing(false);
      } catch (error) {
        // Error will be handled by the store
        setTitle(board.title); // Reset on error
      }
    } else {
      setTitle(board.title);
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveTitle();
    } else if (e.key === 'Escape') {
      setTitle(board.title);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Board Color Indicator */}
      <div 
        className="w-4 h-4 rounded-full border border-neutral-300"
        style={{ backgroundColor: board.color }}
      />
      
      {/* Board Title */}
      <div className="flex items-center space-x-2">
        {isEditing ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSaveTitle}
            onKeyDown={handleKeyPress}
            className="text-xl font-semibold text-neutral-900 bg-transparent border-b-2 border-blue-500 focus:outline-none px-1 py-0.5 min-w-[200px]"
            autoFocus
            maxLength={100}
          />
        ) : (
          <>
            <h1 className="text-xl font-semibold text-neutral-900">
              {board.title}
            </h1>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto"
            >
              <Edit2 className="w-3 h-3" />
            </Button>
          </>
        )}
      </div>
      
      {/* Board Visibility */}
      <div className="flex items-center space-x-1 text-sm text-neutral-500 bg-neutral-100 px-2 py-1 rounded-full">
        {board.isPublic ? (
          <>
            <Eye className="w-3 h-3" />
            <span>Public</span>
          </>
        ) : (
          <>
            <EyeOff className="w-3 h-3" />
            <span>Private</span>
          </>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Clock, MoreVertical } from 'lucide-react';
import { Board } from '@flowboard/types';
import { Button } from '@flowboard/ui';

interface BoardCardProps {
  board: Board;
}

export const BoardCard: React.FC<BoardCardProps> = ({ board }) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTotalCards = () => {
    return board.lists?.reduce((total, list) => total + (list.cards?.length || 0), 0) || 0;
  };

  return (
    <div className="group relative bg-white rounded-lg border border-neutral-200 hover:border-neutral-300 hover:shadow-md transition-all duration-200">
      <Link to={`/boards/${board.id}`} className="block p-6">
        {/* Board Color Bar */}
        <div 
          className="w-full h-1 rounded-full mb-4" 
          style={{ backgroundColor: board.color }}
        />
        
        {/* Board Title */}
        <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-blue-600 transition-colors">
          {board.title}
        </h3>
        
        {/* Board Description */}
        {board.description && (
          <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
            {board.description}
          </p>
        )}
        
        {/* Board Stats */}
        <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{board.members?.length || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 flex items-center justify-center">
                <div className="w-2 h-2 bg-neutral-400 rounded-full" />
              </div>
              <span>{getTotalCards()} cards</span>
            </div>
          </div>
        </div>
        
        {/* Last Updated */}
        <div className="flex items-center text-xs text-neutral-400">
          <Clock className="w-3 h-3 mr-1" />
          <span>Updated {formatDate(board.updatedAt)}</span>
        </div>
      </Link>
      
      {/* More Actions Button */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          // TODO: Implement board actions menu
        }}
      >
        <MoreVertical className="w-4 h-4" />
      </Button>
    </div>
  );
};

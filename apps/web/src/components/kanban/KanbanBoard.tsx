import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Board } from '@flowboard/types';
import { Button } from '@flowboard/ui';
import { KanbanList } from './KanbanList';
import { CreateListModal } from '../lists/CreateListModal';

interface KanbanBoardProps {
  board: Board;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ board }) => {
  const [showCreateListModal, setShowCreateListModal] = useState(false);

  if (!board.lists || board.lists.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-neutral-100 rounded-full flex items-center justify-center">
            <Plus className="w-12 h-12 text-neutral-400" />
          </div>
          <h3 className="text-lg font-medium text-neutral-900 mb-2">No lists yet</h3>
          <p className="text-neutral-600 mb-6">Create your first list to start organizing tasks</p>
          <Button 
            onClick={() => setShowCreateListModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create List
          </Button>
        </div>
        
        <CreateListModal 
          isOpen={showCreateListModal}
          onClose={() => setShowCreateListModal(false)}
          boardId={board.id}
        />
      </div>
    );
  }

  return (
    <div className="h-full">
      <div className="flex space-x-6 overflow-x-auto pb-6">
        {board.lists.map(list => (
          <KanbanList key={list.id} list={list} />
        ))}
        
        {/* Add List Button */}
        <div className="flex-shrink-0">
          <Button
            variant="outline"
            onClick={() => setShowCreateListModal(true)}
            className="h-12 px-4 text-neutral-600 border-neutral-300 border-dashed hover:border-neutral-400 hover:bg-neutral-50 whitespace-nowrap"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add List
          </Button>
        </div>
      </div>
      
      <CreateListModal 
        isOpen={showCreateListModal}
        onClose={() => setShowCreateListModal(false)}
        boardId={board.id}
      />
    </div>
  );
};

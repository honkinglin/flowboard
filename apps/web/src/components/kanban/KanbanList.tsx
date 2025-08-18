import React, { useState } from 'react';
import { Plus, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { List } from '@flowboard/types';
import { Button } from '@flowboard/ui';
import { KanbanCard } from './KanbanCard';
import { CreateCardModal } from '../cards/CreateCardModal';
import { EditListModal } from '../lists/EditListModal';
import { useBoardsStore } from '../../stores/boards';

interface KanbanListProps {
  list: List;
}

export const KanbanList: React.FC<KanbanListProps> = ({ list }) => {
  const { updateList, deleteList } = useBoardsStore();
  const [showCreateCardModal, setShowCreateCardModal] = useState(false);
  const [showEditListModal, setShowEditListModal] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(list.title);
  const [showMenu, setShowMenu] = useState(false);

  const handleSaveTitle = async () => {
    if (title.trim() && title !== list.title) {
      try {
        await updateList(list.id, { title: title.trim() });
        setIsEditingTitle(false);
      } catch (error) {
        // Error is handled by the store
        setTitle(list.title);
        setIsEditingTitle(false);
      }
    } else {
      setTitle(list.title);
      setIsEditingTitle(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveTitle();
    } else if (e.key === 'Escape') {
      setTitle(list.title);
      setIsEditingTitle(false);
    }
  };

  const handleDeleteList = async () => {
    if (window.confirm('Are you sure you want to delete this list? All cards in this list will also be deleted.')) {
      try {
        await deleteList(list.id);
      } catch (error) {
        // Error is handled by the store
      }
    }
    setShowMenu(false);
  };

  return (
    <div className="flex-shrink-0 w-72">
      <div className="bg-neutral-100 rounded-lg p-4">
        {/* List Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1 mr-2">
            {isEditingTitle ? (
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={handleSaveTitle}
                onKeyDown={handleKeyPress}
                className="w-full font-medium text-neutral-900 bg-white border border-neutral-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                autoFocus
                maxLength={100}
              />
            ) : (
              <div className="flex items-center group">
                <h3 className="font-medium text-neutral-900 cursor-pointer flex-1" onClick={() => setIsEditingTitle(true)}>
                  {list.title}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditingTitle(true)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto ml-1"
                >
                  <Edit2 className="w-3 h-3" />
                </Button>
              </div>
            )}
          </div>
          
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 h-auto"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
            
            {showMenu && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg border border-neutral-200 py-1 z-20">
                  <button
                    onClick={() => {
                      setShowEditListModal(true);
                      setShowMenu(false);
                    }}
                    className="flex items-center w-full px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit List
                  </button>
                  <button
                    onClick={handleDeleteList}
                    className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete List
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-3 mb-4">
          {list.cards?.map(card => (
            <KanbanCard key={card.id} card={card} />
          ))}
        </div>

        {/* Add Card Button */}
        <Button
          variant="ghost"
          onClick={() => setShowCreateCardModal(true)}
          className="w-full justify-start text-neutral-600 hover:bg-neutral-200 border-neutral-300 border-dashed border"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Card
        </Button>
      </div>

      {/* Create Card Modal */}
      <CreateCardModal 
        isOpen={showCreateCardModal}
        onClose={() => setShowCreateCardModal(false)}
        listId={list.id}
        position={list.cards?.length || 0}
      />

      {/* Edit List Modal */}
      <EditListModal
        isOpen={showEditListModal}
        onClose={() => setShowEditListModal(false)}
        list={list}
      />
    </div>
  );
};

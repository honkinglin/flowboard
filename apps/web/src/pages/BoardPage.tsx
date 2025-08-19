import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Users, Settings, MoreVertical } from 'lucide-react';
import { useBoardsStore } from '../stores/boards';
import { Button } from '@flowboard/ui';
import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { CreateListModal } from '../components/lists/CreateListModal';
import { BoardHeader } from '../components/boards/BoardHeader.tsx';

export const BoardPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentBoard, loading, error, fetchBoard, clearCurrentBoard, clearError } = useBoardsStore();
  const [showCreateListModal, setShowCreateListModal] = useState(false);
  const fetchRef = useRef<string | null>(null);

  useEffect(() => {
    if (id) {
      // Always fetch if ID changes or if we don't have current board data
      if (id !== fetchRef.current || !currentBoard) {
        fetchRef.current = id;
        // Clear current board before fetching new one
        clearCurrentBoard();
        fetchBoard(id);
      }
    }
    return () => {
      clearCurrentBoard();
      // Reset fetchRef when component unmounts
      fetchRef.current = null;
    };
  }, [id, fetchBoard, clearCurrentBoard]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  if (loading && !currentBoard) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading board...</p>
        </div>
      </div>
    );
  }

  if (!currentBoard && !loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-neutral-100 rounded-full flex items-center justify-center">
            <Users className="w-12 h-12 text-neutral-400" />
          </div>
          <h3 className="text-lg font-medium text-neutral-900 mb-2">Board not found</h3>
          <p className="text-neutral-600 mb-6">The board you're looking for doesn't exist or you don't have access to it.</p>
          <Button 
            onClick={() => navigate('/boards')}
            variant="outline"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Boards
          </Button>
        </div>
      </div>
    );
  }

  if (!currentBoard) return null;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/boards')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="h-6 w-px bg-neutral-300" />
            <BoardHeader board={currentBoard} />
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCreateListModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add List
            </Button>
            <Button variant="ghost" size="sm">
              <Users className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-800">{error}</p>
              </div>
              <div className="ml-auto pl-3">
                <button
                  onClick={clearError}
                  className="inline-flex text-red-400 hover:text-red-600"
                >
                  <span className="sr-only">Dismiss</span>
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Kanban Board */}
      <div className="p-6">
        <KanbanBoard board={currentBoard} />
      </div>

      {/* Create List Modal */}
      {currentBoard && (
        <CreateListModal 
          isOpen={showCreateListModal}
          onClose={() => setShowCreateListModal(false)}
          boardId={currentBoard.id}
        />
      )}
    </div>
  );
};

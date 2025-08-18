import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth';
import { Button } from '@flowboard/ui';
import { formatDate } from '@flowboard/utils';
import './App.css';

function App() {
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <div className="flex justify-between items-center w-full max-w-6xl mx-auto">
            <div>
              <h1>🚀 Flowboard</h1>
              <p>A modern kanban board application</p>
            </div>
            {isAuthenticated && user && (
              <div className="flex items-center gap-4">
                <span className="text-sm opacity-90">
                  Welcome, {user.username}!
                </span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={logout}
                >
                  Logout
                </Button>
              </div>
            )}
          </div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function Home() {
  const { isAuthenticated } = useAuthStore();
  const currentDate = formatDate(new Date(), 'EEEE, MMMM do, yyyy');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Welcome to Flowboard</h2>
        <p className="text-gray-600 mb-4">
          Your modern kanban board application is running successfully!
        </p>
        <p className="text-sm text-gray-500">
          Today is {currentDate}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2">Frontend</h3>
          <p className="text-sm text-blue-600">React + Vite + TypeScript</p>
          <ul className="text-xs text-blue-500 mt-2 space-y-1">
            <li>• Modern React with Hooks</li>
            <li>• TypeScript for type safety</li>
            <li>• Tailwind CSS for styling</li>
          </ul>
        </div>
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <h3 className="font-semibold text-green-800 mb-2">Backend</h3>
          <p className="text-sm text-green-600">NestJS + Prisma + PostgreSQL</p>
          <ul className="text-xs text-green-500 mt-2 space-y-1">
            <li>• Enterprise-grade Node.js framework</li>
            <li>• Type-safe database operations</li>
            <li>• RESTful API with Swagger</li>
          </ul>
        </div>
        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-purple-800 mb-2">Real-time</h3>
          <p className="text-sm text-purple-600">Socket.IO + WebSocket</p>
          <ul className="text-xs text-purple-500 mt-2 space-y-1">
            <li>• Live collaboration</li>
            <li>• Real-time updates</li>
            <li>• Instant notifications</li>
          </ul>
        </div>
      </div>

      {!isAuthenticated && (
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Get started by creating your first kanban board
          </p>
          <Button>
            Create Board
          </Button>
        </div>
      )}
    </div>
  );
}

export default App;

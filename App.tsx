import React, { useState } from 'react';
import { UserForm } from './components/UserForm';
import { AdminDashboard } from './components/AdminDashboard';
import { Login } from './components/Login';
import { LayoutDashboard, FileText } from 'lucide-react';

export default function App() {
  const [isAdminView, setIsAdminView] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    // Optional: Redirect back to User Form or stay on Login page
    // setIsAdminView(false); 
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-xl text-gray-900 tracking-tight">ReportApp</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsAdminView(false)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  !isAdminView 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                Form User
              </button>
              <button
                onClick={() => setIsAdminView(true)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isAdminView 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 mr-1.5" />
                Admin
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-10 px-4 sm:px-6 lg:px-8">
        {isAdminView ? (
          isAuthenticated ? (
            <AdminDashboard onLogout={handleLogout} />
          ) : (
            <Login onLogin={handleLoginSuccess} />
          )
        ) : (
          <UserForm />
        )}
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { User, Settings, Share2, Download } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  user?: { username: string; subscriptionTier: string };
  onInviteCollaborators?: () => void;
  onExport?: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  user,
  onInviteCollaborators,
  onExport
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-primary">CollabCanvas</h1>
          <div className="text-sm text-text-secondary">
            Design Project #1
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={onInviteCollaborators}
            className="btn-secondary flex items-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Invite</span>
          </button>
          
          <button
            onClick={onExport}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 transition-colors duration-base"
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">
                {user?.username || 'User'}
              </span>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-surface border border-gray-200 rounded-lg shadow-modal py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-200">
                  <div className="text-sm font-medium">{user?.username || 'User'}</div>
                  <div className="text-xs text-text-secondary capitalize">
                    {user?.subscriptionTier || 'free'} plan
                  </div>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {children}
      </main>
    </div>
  );
};
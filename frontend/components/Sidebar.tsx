import React from 'react';
import { Home, Search, Heart, ClipboardList, PawPrint, User, LogOut } from 'lucide-react';
import type { TabMenu } from '../types/petpal';

interface SidebarProps {
  activeTab: TabMenu;
  onSelectTab: (tab: TabMenu) => void;
  savedCount: number;
  statusCount: number;
  userName: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  savedCount,
  statusCount,
  userName,
}) => {
  const menuItems: { id: TabMenu; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <Home className="w-4 h-4" /> },
    { id: 'explore', label: 'Explore', icon: <Search className="w-4 h-4" /> },
    { id: 'saved', label: `Saved (${savedCount})`, icon: <Heart className="w-4 h-4" /> },
    { id: 'status', label: `Status (${statusCount})`, icon: <ClipboardList className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between min-h-screen p-4 shrink-0">
      <div>
        <div className="flex items-center gap-2 px-3 py-4 mb-4">
          <PawPrint className="w-6 h-6 text-orange-500 fill-orange-500" />
          <span className="text-xl font-bold text-orange-500 tracking-tight">PetPal</span>
        </div>

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-orange-50 text-orange-600 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-orange-50/50 border border-orange-100">
          <div className="flex items-center gap-2.5">
            <User className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-semibold text-gray-800">{userName}</span>
          </div>
          <button
            title="Keluar"
            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

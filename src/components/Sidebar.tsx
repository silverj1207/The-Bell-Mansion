import React from 'react';
import { Book, Home, Users } from 'lucide-react';
import { NavigationItem } from '../types';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export const NAV_ITEMS: NavigationItem[] = [
  { id: 'worldview', label: '세계관', icon: 'Book' },
  { id: 'mansion', label: '벨 저택', icon: 'Home' },
  { id: 'npcs', label: '등장인물', icon: 'Users' },
];

const icons: Record<string, React.ReactNode> = {
  Book: <Book className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
};

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-neutral-900/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-72 bg-neutral-900 border-r border-neutral-800 transition-transform duration-300 ease-in-out flex flex-col lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-neutral-800">
          <h1 className="text-xl font-serif text-neutral-100 tracking-wide">계절의 문</h1>
          <p className="text-sm text-neutral-400 mt-1">세계관 안내서</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={cn(
                "w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                activeTab === item.id 
                  ? "bg-neutral-800 text-neutral-100 font-medium" 
                  : "text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200"
              )}
            >
              {icons[item.icon]}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>


      </div>
    </>
  );
}

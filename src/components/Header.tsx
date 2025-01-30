import React from 'react';
import { Settings, Bell, HelpCircle } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

const tabs = [
  { name: 'Playground', id: 'playground' },
  { name: 'Projects', id: 'projects' },
  { name: 'LLM Builder', id: 'llm-builder' }
];

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold text-gray-800">Visual LLM Builder</span>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Beta</span>
        </div>
        <div className="flex items-center gap-8">
          <nav className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  px-4 py-2 text-sm font-medium rounded-md transition-colors
                  ${activeTab === tab.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                  }
                `}
              >
                {tab.name}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-full">
              <HelpCircle className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-full">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-full">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">JD</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
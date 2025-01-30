import React from 'react';

const tabs = [
  { name: 'Playground', id: 'playground' },
  { name: 'Projects', id: 'projects' },
  { name: 'LLM Builder', id: 'llm-builder' }
];

interface NavigationProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <div className="w-48 border-l border-gray-200 bg-white">
      <nav className="flex flex-col py-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              py-2 px-6 text-left text-sm font-medium transition-colors
              ${activeTab === tab.id
                ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50'
              }
            `}
          >
            {tab.name}
          </button>
        ))}
      </nav>
    </div>
  );
}
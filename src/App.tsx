import React from 'react';
import Header from './components/Header';
import Playground from './components/Playground';
import Sidebar from './components/Sidebar';
import WorkflowCanvas from './components/WorkflowCanvas';

function App() {
  const [activeTab, setActiveTab] = React.useState('playground');

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 overflow-hidden">
        {activeTab === 'llm-builder' && (
          <div className="flex h-full">
            <Sidebar />
            <WorkflowCanvas />
          </div>
        )}
        {activeTab === 'playground' && <Playground />}
        {activeTab === 'projects' && (
          <div className="flex-1 p-8">
            <h1 className="text-2xl font-semibold text-gray-800">Projects</h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
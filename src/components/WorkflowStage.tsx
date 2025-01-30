import React from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';

interface WorkflowComponent {
  name: string;
  status?: 'pending' | 'running' | 'completed' | 'error';
}

interface WorkflowStageProps {
  title: string;
  components: WorkflowComponent[];
  onDrop: (component: WorkflowComponent) => void;
  onRemove: (index: number) => void;
  onComponentClick: (component: WorkflowComponent) => void;
  isExecuting?: boolean;
}

export default function WorkflowStage({ 
  title, 
  components, 
  onDrop, 
  onRemove,
  onComponentClick,
  isExecuting
}: WorkflowStageProps) {
  const [isOver, setIsOver] = React.useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);
    const componentData = e.dataTransfer.getData('component');
    if (componentData) {
      const component = JSON.parse(componentData);
      onDrop(component);
    }
  };

  return (
    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 w-full max-w-md">
      <h3 className="text-blue-800 font-medium mb-3 text-center">{title}</h3>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`bg-white rounded border ${
          isOver ? 'border-blue-400 border-dashed' : 'border-blue-100'
        } p-3 shadow-sm min-h-[120px] max-h-[200px] overflow-y-auto transition-colors
        scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-transparent hover:scrollbar-thumb-blue-300`}
      >
        {components.length === 0 ? (
          <p className="text-sm text-gray-400 text-center">Drag components here</p>
        ) : (
          <div className="flex flex-col gap-2">
            {components.map((component, index) => (
              <div
                key={`${component.name}-${index}`}
                onClick={() => !isExecuting && onComponentClick(component)}
                className={`group text-sm p-3 rounded border transition-all relative flex items-center justify-between mx-auto w-[90%] ${
                  component.status === 'completed'
                    ? 'bg-green-50 border-green-200 shadow-sm'
                    : component.status === 'running'
                    ? 'bg-blue-50 border-blue-200 shadow-sm'
                    : 'bg-gray-50 border-gray-200'
                } ${
                  isExecuting ? 'cursor-default' : 'cursor-pointer hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <span className={`flex-1 text-center ${component.status === 'completed' ? 'font-medium text-green-700' : ''}`}>
                  {component.name}
                </span>
                {component.status === 'completed' ? (
                  <CheckCircle className="w-5 h-5 text-green-500 absolute right-2" />
                ) : component.status === 'running' ? (
                  <Loader2 className="w-5 h-5 text-blue-500 animate-spin absolute right-2" />
                ) : (
                  !isExecuting && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(index);
                      }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500 absolute right-2"
                      title="Remove component"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="mt-2 text-xs text-gray-500 flex items-center justify-between">
        <span>{components.length} component{components.length !== 1 ? 's' : ''}</span>
        {components.length > 0 && (
          <span className="text-blue-500">Scroll to see more</span>
        )}
      </div>
    </div>
  );
}
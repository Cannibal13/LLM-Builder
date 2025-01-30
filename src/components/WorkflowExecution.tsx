import React from 'react';
import { CheckCircle } from 'lucide-react';

interface WorkflowComponent {
  name: string;
  status?: 'pending' | 'running' | 'completed' | 'error';
}

interface StageComponents {
  [key: string]: WorkflowComponent[];
}

interface WorkflowExecutionProps {
  stageComponents: StageComponents;
}

export default function WorkflowExecution({ stageComponents }: WorkflowExecutionProps) {
  return (
    <div className="space-y-8">
      {Object.entries(stageComponents).map(([stage, components]) => (
        <div key={stage} className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800">{stage}</h3>
          <div className="space-y-3">
            {components.map((component, index) => (
              <div
                key={`${component.name}-${index}`}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  component.status === 'completed' ? 'bg-green-50 border-green-100' : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {component.status === 'completed' && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                  <span className="text-gray-700">{component.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
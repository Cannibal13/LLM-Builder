import React from 'react';
import { ArrowDown, AlertCircle, XCircle, ExternalLink } from 'lucide-react';
import WorkflowStage from './WorkflowStage';
import ComponentDetails from './ComponentDetails';

interface WorkflowComponent {
  name: string;
  status?: 'pending' | 'running' | 'completed' | 'error';
  config?: {
    fileUrl?: string;
    modelType?: string;
  };
  error?: string;
}

interface ErrorMessage {
  message: string;
  timestamp: number;
}

interface StageComponents {
  [key: string]: WorkflowComponent[];
}

export default function WorkflowCanvas() {
  const [projectName, setProjectName] = React.useState('');
  const [stageComponents, setStageComponents] = React.useState<StageComponents>({
    'Data Connectors': [],
    'Data Pre-processing': [],
    'Model Building': [],
    'Deployment': [],
    'Consumption': []
  });
  const [isExecuting, setIsExecuting] = React.useState(false);
  const [selectedComponent, setSelectedComponent] = React.useState<WorkflowComponent | null>(null);
  const [error, setError] = React.useState<ErrorMessage | null>(null);
  const [dataWorkerUrl, setDataWorkerUrl] = React.useState<string | null>(null);

  const handleDrop = (stage: string, component: WorkflowComponent) => {
    setStageComponents(prev => ({
      ...prev,
      [stage]: [...prev[stage], { ...component, status: 'pending' }]
    }));
  };

  const handleRemove = (stage: string, index: number) => {
    setStageComponents(prev => ({
      ...prev,
      [stage]: prev[stage].filter((_, i) => i !== index)
    }));
  };

  const handleConfigUpdate = (component: WorkflowComponent, config: any) => {
    setStageComponents(prev => {
      const newState = { ...prev };
      Object.keys(newState).forEach(stage => {
        newState[stage] = newState[stage].map(comp => 
          comp === component ? { ...comp, config } : comp
        );
      });
      return newState;
    });
  };

  const showError = (message: string) => {
    setError({ message, timestamp: Date.now() });
    setTimeout(() => setError(null), 5000);
  };

  const callS3UploadAPI = async (s3Link: string) => {
    try {
      const formData = new URLSearchParams();
      formData.append('upload_type', 's3');
      formData.append('s3_link', s3Link);

      const response = await fetch('https://1e73-44-211-22-199.ngrok-free.app/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'accept': 'application/json'
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error calling S3 upload API:', error);
      throw error;
    }
  };

  const callOCRAPI = async () => {
    try {
      const response = await fetch('https://1e73-44-211-22-199.ngrok-free.app/ocr', {
        method: 'POST',
        headers: {
          'accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`OCR API request failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error calling OCR API:', error);
      throw error;
    }
  };

  const callPIIRedactionAPI = async () => {
    try {
      const response = await fetch('https://1e73-44-211-22-199.ngrok-free.app/pii', {
        method: 'POST',
        headers: {
          'accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`PII Redaction API request failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error calling PII Redaction API:', error);
      throw error;
    }
  };

  const callModelUseAPI = async (modelType: string) => {
    try {
      const modelParam = modelType.toLowerCase().replace(/\s+/g, '-');
      
      const response = await fetch(`https://1e73-44-211-22-199.ngrok-free.app/select-model?model=${modelParam}`, {
        method: 'POST',
        headers: {
          'accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Model Use API request failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error calling Model Use API:', error);
      throw error;
    }
  };

  const callInferenceOptimizationAPI = async () => {
    try {
      const response = await fetch('https://1e73-44-211-22-199.ngrok-free.app/infer', {
        method: 'POST',
        headers: {
          'accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Inference Optimization API request failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error calling Inference Optimization API:', error);
      throw error;
    }
  };

  const callLabelStudioAPI = async () => {
    try {
      const response = await fetch('https://1e73-44-211-22-199.ngrok-free.app/data_worker', {
        method: 'POST',
        headers: {
          'accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Label Studio Integration API request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (data.status) {
        setDataWorkerUrl(data.status);
      }
      return data;
    } catch (error) {
      console.error('Error calling Label Studio Integration API:', error);
      throw error;
    }
  };

  const updateComponentStatus = (stage: string, componentIndex: number, status: 'running' | 'completed' | 'error', error?: string) => {
    setStageComponents(prev => ({
      ...prev,
      [stage]: prev[stage].map((comp, idx) =>
        idx === componentIndex ? { ...comp, status, error } : comp
      )
    }));
  };

  const executeComponent = async (stage: string, component: WorkflowComponent, index: number) => {
    updateComponentStatus(stage, index, 'running');

    try {
      switch (component.name) {
        case 'S3 Bucket':
          if (!component.config?.fileUrl) {
            throw new Error('S3 Bucket component requires a file URL');
          }
          await callS3UploadAPI(component.config.fileUrl);
          break;

        case 'OCR':
          await callOCRAPI();
          break;

        case 'PII Redaction':
          await callPIIRedactionAPI();
          break;

        case 'Model Use':
          if (!component.config?.modelType) {
            throw new Error('Model Use component requires a model type');
          }
          await callModelUseAPI(component.config.modelType);
          break;

        case 'Inference Optimization':
          await callInferenceOptimizationAPI();
          break;

        case 'Label Studio Integration':
          await callLabelStudioAPI();
          break;
      }

      updateComponentStatus(stage, index, 'completed');
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Component execution failed';
      updateComponentStatus(stage, index, 'error', errorMessage);
      showError(`${component.name} failed: ${errorMessage}`);
      return false;
    }
  };

  const executeWorkflowSequentially = async () => {
    const stages = Object.entries(stageComponents);
    
    for (const [stage, components] of stages) {
      for (let i = 0; i < components.length; i++) {
        const component = components[i];
        
        if (component.status === 'completed') {
          continue;
        }

        const success = await executeComponent(stage, component, i);
        
        if (!success) {
          setIsExecuting(false);
          return;
        }
      }
    }

    setIsExecuting(false);
  };

  const startExecution = async () => {
    if (!projectName.trim()) {
      showError('Please enter a project name');
      return;
    }
    
    const hasComponents = Object.values(stageComponents).some(components => components.length > 0);
    if (!hasComponents) {
      showError('Please add at least one component to your workflow');
      return;
    }

    setIsExecuting(true);
    setError(null);
    setDataWorkerUrl(null);

    try {
      await executeWorkflowSequentially();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error('Error during workflow execution:', error);
      showError(`Workflow execution failed: ${errorMessage}`);
      setIsExecuting(false);
    }
  };

  const openDataWorker = () => {
    if (dataWorkerUrl) {
      window.open(dataWorkerUrl, '_blank');
    }
  };

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 bg-gray-50 p-8 overflow-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 max-w-2xl mx-auto">
          <div className="mb-6">
            <label htmlFor="projectName" className="block text-sm font-medium text-gray-700 mb-2">
              Project Name
            </label>
            <input
              type="text"
              id="projectName"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your project name"
              disabled={isExecuting}
            />
          </div>
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md flex items-center gap-2 text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="flex-1">{error.message}</span>
              <button 
                onClick={() => setError(null)}
                className="p-1 hover:bg-red-100 rounded-full"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>
          )}
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Workflow Builder</h2>
          <div className="flex flex-col items-center gap-4 min-h-max w-full">
            {Object.keys(stageComponents).map((stage, index) => (
              <React.Fragment key={stage}>
                <WorkflowStage
                  title={stage}
                  components={stageComponents[stage]}
                  onDrop={(component) => handleDrop(stage, component)}
                  onRemove={(index) => handleRemove(stage, index)}
                  onComponentClick={setSelectedComponent}
                  isExecuting={isExecuting}
                />
                {index < Object.keys(stageComponents).length - 1 && (
                  <ArrowDown className="w-6 h-6 text-gray-400" />
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={startExecution}
              disabled={isExecuting}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                isExecuting
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isExecuting ? 'Executing...' : 'Submit Workflow'}
            </button>
            {dataWorkerUrl && (
              <button
                onClick={openDataWorker}
                className="px-6 py-2 rounded-md font-medium bg-green-600 text-white hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                Open Data Worker
                <ExternalLink className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
      {!isExecuting && (
        <ComponentDetails
          component={selectedComponent}
          onClose={() => setSelectedComponent(null)}
          onConfigUpdate={handleConfigUpdate}
        />
      )}
    </div>
  );
}
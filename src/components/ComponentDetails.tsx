import React from 'react';
import { X } from 'lucide-react';

interface ComponentConfig {
  name: string;
  description: string;
  inputs: {
    name: string;
    type: string;
    description: string;
    required?: boolean;
    options?: string[];
  }[];
}

const componentConfigs: { [key: string]: ComponentConfig } = {
  'S3 Bucket': {
    name: 'S3 Bucket',
    description: 'Connect to and manage data in Amazon S3 buckets.',
    inputs: [
      {
        name: 'fileUrl',
        type: 'string',
        description: 'Direct S3 file URL or path',
        required: true
      },
      {
        name: 'bucketName',
        type: 'string',
        description: 'Name of the S3 bucket',
        required: true
      },
      {
        name: 'region',
        type: 'select',
        description: 'AWS region of the bucket',
        required: true
      },
      {
        name: 'accessKeyId',
        type: 'string',
        description: 'AWS access key ID',
        required: true
      },
      {
        name: 'prefix',
        type: 'string',
        description: 'Prefix/folder path within the bucket'
      }
    ]
  },
  'File Upload': {
    name: 'File Upload',
    description: 'Upload and process local files for data ingestion.',
    inputs: [
      {
        name: 'allowedTypes',
        type: 'multiselect',
        description: 'Allowed file types',
        required: true
      },
      {
        name: 'maxFileSize',
        type: 'string',
        description: 'Maximum file size (in MB)',
        required: true
      },
      {
        name: 'parallel',
        type: 'boolean',
        description: 'Enable parallel uploads'
      }
    ]
  },
  'ICD Embeddings': {
    name: 'ICD Embeddings',
    description: 'Process and generate embeddings for ICD (International Classification of Diseases) codes.',
    inputs: [
      {
        name: 'icdVersion',
        type: 'select',
        description: 'ICD code version to use',
        required: true
      },
      {
        name: 'embeddingModel',
        type: 'select',
        description: 'Model to use for generating embeddings',
        required: true
      },
      {
        name: 'contextWindow',
        type: 'string',
        description: 'Number of surrounding codes to consider for context',
        required: true
      },
      {
        name: 'includeDescriptions',
        type: 'boolean',
        description: 'Include detailed code descriptions in embeddings'
      },
      {
        name: 'hierarchicalContext',
        type: 'boolean',
        description: 'Consider hierarchical relationships between codes'
      },
      {
        name: 'outputDimension',
        type: 'string',
        description: 'Dimension of the output embeddings',
        required: true
      }
    ]
  },
  'Model Use': {
    name: 'Model Use',
    description: 'Select and configure the language model to use for your application.',
    inputs: [
      {
        name: 'modelType',
        type: 'select',
        description: 'Select the language model to use',
        required: true,
        options: ['GPT-4', 'Claude', 'Llama3']
      },
      {
        name: 'temperature',
        type: 'string',
        description: 'Model temperature (0.0 to 1.0)',
        required: true
      },
      {
        name: 'maxTokens',
        type: 'string',
        description: 'Maximum tokens for model response',
        required: true
      }
    ]
  },
  'OCR': {
    name: 'OCR',
    description: 'Extract text from images and documents using Optical Character Recognition.',
    inputs: [
      {
        name: 'language',
        type: 'select',
        description: 'Primary language of the document',
        required: true
      },
      {
        name: 'enhanceResolution',
        type: 'boolean',
        description: 'Enhance image resolution before processing'
      }
    ]
  },
  'PII Redaction': {
    name: 'PII Redaction',
    description: 'Automatically detect and redact personally identifiable information from text.',
    inputs: [
      {
        name: 'entities',
        type: 'multiselect',
        description: 'PII entities to redact',
        required: true
      },
      {
        name: 'replacementChar',
        type: 'string',
        description: 'Character to use for redaction'
      }
    ]
  }
};

interface ComponentDetailsProps {
  component: { name: string } | null;
  onClose: () => void;
  onConfigUpdate: (component: any, config: any) => void;
}

export default function ComponentDetails({ component, onClose, onConfigUpdate }: ComponentDetailsProps) {
  const [config, setConfig] = React.useState<{[key: string]: any}>({});

  if (!component) return null;

  const componentConfig = componentConfigs[component.name] || {
    name: component.name,
    description: 'Configuration pending...',
    inputs: []
  };

  const handleInputChange = (name: string, value: any) => {
    const newConfig = { ...config, [name]: value };
    setConfig(newConfig);
    onConfigUpdate(component, newConfig);
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">{componentConfig.name}</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Description</h4>
          <p className="text-sm text-gray-600">{componentConfig.description}</p>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Configuration</h4>
          <div className="space-y-4">
            {componentConfig.inputs.map((input) => (
              <div key={input.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {input.name}
                  {input.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                {input.type === 'select' && (
                  <select
                    className="w-full rounded-md border border-gray-300 shadow-sm px-3 py-2 text-sm"
                    value={config[input.name] || ''}
                    onChange={(e) => handleInputChange(input.name, e.target.value)}
                  >
                    <option value="">Select...</option>
                    {input.options?.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                )}
                {input.type === 'multiselect' && (
                  <select
                    multiple
                    className="w-full rounded-md border border-gray-300 shadow-sm px-3 py-2 text-sm"
                    value={config[input.name] || []}
                    onChange={(e) => handleInputChange(input.name, Array.from(e.target.selectedOptions, option => option.value))}
                  >
                    <option value="">Select options...</option>
                  </select>
                )}
                {input.type === 'string' && (
                  <input
                    type="text"
                    className="w-full rounded-md border border-gray-300 shadow-sm px-3 py-2 text-sm"
                    placeholder="Enter value..."
                    value={config[input.name] || ''}
                    onChange={(e) => handleInputChange(input.name, e.target.value)}
                  />
                )}
                {input.type === 'boolean' && (
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300"
                      checked={config[input.name] || false}
                      onChange={(e) => handleInputChange(input.name, e.target.checked)}
                    />
                    Enable
                  </label>
                )}
                <p className="mt-1 text-xs text-gray-500">{input.description}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => onConfigUpdate(component, config)}
          className="w-full bg-blue-600 text-white rounded-md py-2 text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Apply Changes
        </button>
      </div>
    </div>
  );
}
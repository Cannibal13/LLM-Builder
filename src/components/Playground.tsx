import React from 'react';
import { RefreshCw } from 'lucide-react';

export default function Playground() {
  const [model, setModel] = React.useState('Meta Llama 3 8B Instruct Reference');
  const [systemPrompt, setSystemPrompt] = React.useState('Default');
  const [temperature, setTemperature] = React.useState(0.7);
  const [topP, setTopP] = React.useState(0.7);
  const [topK, setTopK] = React.useState(50);
  const [repetitionPenalty, setRepetitionPenalty] = React.useState(1);
  const [safetyModel, setSafetyModel] = React.useState('None');
  const [autoLength, setAutoLength] = React.useState(true);
  const [outputLength, setOutputLength] = React.useState(512);

  return (
    <div className="flex-1 flex">
      <div className="flex-1 p-4">
        <div className="flex gap-2 mb-4">
          <button className="px-4 py-1 text-sm font-medium bg-blue-50 text-blue-600 rounded-md">UI</button>
          <button className="px-4 py-1 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">API</button>
        </div>
        <div className="h-[calc(100vh-8rem)] flex flex-col">
          <div className="flex-1 overflow-auto">
            {/* Chat messages will go here */}
          </div>
          <div className="mt-4">
            <div className="relative">
              <textarea
                className="w-full p-4 pr-12 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                placeholder="Enter text here"
              />
              <button className="absolute right-4 bottom-4 p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-80 border-l border-gray-200 p-6 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">MODEL</h3>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full rounded-md border border-gray-300 p-2 text-sm"
            >
              <option>Meta Llama 3 8B Instruct Reference</option>
            </select>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">PARAMETERS</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">System Prompt</label>
                <select
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  className="w-full rounded-md border border-gray-300 p-2 text-sm"
                >
                  <option>Default</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-600">Temperature</label>
                  <span className="text-sm text-gray-600">{temperature}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-600">Top-P</label>
                  <span className="text-sm text-gray-600">{topP}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={topP}
                  onChange={(e) => setTopP(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-600">Top-K</label>
                  <span className="text-sm text-gray-600">{topK}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-600">Repetition Penalty</label>
                  <span className="text-sm text-gray-600">{repetitionPenalty}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="2"
                  step="0.1"
                  value={repetitionPenalty}
                  onChange={(e) => setRepetitionPenalty(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={autoLength}
                    onChange={(e) => setAutoLength(e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm text-gray-600">Auto-set output length</span>
                </label>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-600">Output Length</label>
                  <span className="text-sm text-gray-600">{outputLength}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="1024"
                  value={outputLength}
                  onChange={(e) => setOutputLength(Number(e.target.value))}
                  disabled={autoLength}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Safety Models</label>
                <select
                  value={safetyModel}
                  onChange={(e) => setSafetyModel(e.target.value)}
                  className="w-full rounded-md border border-gray-300 p-2 text-sm"
                >
                  <option>None</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
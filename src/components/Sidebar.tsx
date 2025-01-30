import React from 'react';
import { 
  Database, 
  Brain, 
  Rocket, 
  Users,
  ChevronRight,
  ScanText,
  Shield,
  Upload,
  CheckCircle,
  Scissors,
  Cog,
  Scale,
  Dumbbell,
  Zap,
  Award,
  FileCheck,
  Container,
  Gauge,
  Link,
  LineChart,
  Cloud,
  HardDrive,
  Network,
  Bot
} from 'lucide-react';
import DraggableComponent from './DraggableComponent';

const menuItems = [
  {
    title: 'Data Connectors',
    icon: <HardDrive className="w-5 h-5" />,
    items: [
      { name: 'S3 Bucket', icon: <Cloud className="w-4 h-4" /> },
      { name: 'File Upload', icon: <Upload className="w-4 h-4" /> },
    ]
  },
  {
    title: 'Data Pre-processing',
    icon: <Database className="w-5 h-5" />,
    items: [
      { name: 'OCR', icon: <ScanText className="w-4 h-4" /> },
      { name: 'PII Redaction', icon: <Shield className="w-4 h-4" /> },
      { name: 'Upload to Annotations', icon: <Upload className="w-4 h-4" /> },
      { name: 'Quality Check', icon: <CheckCircle className="w-4 h-4" /> },
      { name: 'Chunking', icon: <Scissors className="w-4 h-4" /> },
      { name: 'Custom Processing', icon: <Cog className="w-4 h-4" /> },
      { name: 'Data Compliance', icon: <Scale className="w-4 h-4" /> },
      { name: 'ICD Embeddings', icon: <Network className="w-4 h-4" /> },
    ]
  },
  {
    title: 'Model Building',
    icon: <Brain className="w-5 h-5" />,
    items: [
      { name: 'Model Training', icon: <Dumbbell className="w-4 h-4" /> },
      { name: 'Optimization', icon: <Zap className="w-4 h-4" /> },
      { name: 'Re-ranker Training', icon: <Award className="w-4 h-4" /> },
      { name: 'Model Compliance', icon: <FileCheck className="w-4 h-4" /> },
      { name: 'Model Use', icon: <Bot className="w-4 h-4" /> },
    ]
  },
  {
    title: 'Deployment',
    icon: <Rocket className="w-5 h-5" />,
    items: [
      { name: 'Scalability', icon: <Container className="w-4 h-4" /> },
      { name: 'Inference Optimization', icon: <Gauge className="w-4 h-4" /> },
    ]
  },
  {
    title: 'Consumption',
    icon: <Users className="w-5 h-5" />,
    items: [
      { name: 'Label Studio Integration', icon: <Link className="w-4 h-4" /> },
      { name: 'Change Measurement', icon: <LineChart className="w-4 h-4" /> },
    ]
  }
];

export default function Sidebar() {
  const [expandedSection, setExpandedSection] = React.useState('Data Pre-processing');

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">LLM Ops Platform</h2>
        <nav>
          {menuItems.map((section) => (
            <div key={section.title} className="mb-2">
              <button
                onClick={() => setExpandedSection(section.title)}
                className="w-full flex items-center justify-between p-2 text-left text-gray-700 hover:bg-gray-50 rounded-md"
              >
                <div className="flex items-center gap-2">
                  {section.icon}
                  <span className="text-sm font-medium">{section.title}</span>
                </div>
                <ChevronRight
                  className={`w-4 h-4 transition-transform ${
                    expandedSection === section.title ? 'rotate-90' : ''
                  }`}
                />
              </button>
              {expandedSection === section.title && (
                <div className="ml-6 mt-1 space-y-1">
                  {section.items.map((item) => (
                    <DraggableComponent
                      key={item.name}
                      name={item.name}
                      icon={item.icon}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
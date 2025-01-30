import React from 'react';
import { LucideIcon } from 'lucide-react';

interface DraggableComponentProps {
  name: string;
  icon: React.ReactNode;
}

export default function DraggableComponent({ name, icon }: DraggableComponentProps) {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('component', JSON.stringify({ name }));
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="w-full flex items-center gap-2 p-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md cursor-move"
    >
      {icon}
      <span>{name}</span>
    </div>
  );
}
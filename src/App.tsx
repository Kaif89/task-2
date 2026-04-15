import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { Sidebar } from './components/layout/Sidebar';
import { Canvas } from './components/layout/Canvas';
import { usePageBuilder, PageBuilderProvider } from './hooks/usePageBuilder';
import type { BlockType } from './types';

const PageBuilder: React.FC = () => {
  const { addBlock, moveBlock } = usePageBuilder();

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    // Dropped outside the list
    if (!destination) {
      return;
    }

    // Moving within the canvas
    if (source.droppableId === 'canvas' && destination.droppableId === 'canvas') {
      moveBlock(source.index, destination.index);
      return;
    }

    // Dropping from sidebar to canvas
    if (source.droppableId === 'sidebar-palette' && destination.droppableId === 'canvas') {
      // The draggableId from sidebar should be 'template-type'
      const typeStr = result.draggableId.replace('template-', '');
      addBlock(typeStr as BlockType, destination.index);
      return;
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex h-screen bg-slate-100 overflow-hidden text-slate-800 antialiased font-sans">
        <Sidebar />
        <Canvas />
      </div>
    </DragDropContext>
  );
};

function App() {
  return (
    <PageBuilderProvider>
      <PageBuilder />
    </PageBuilderProvider>
  );
}

export default App;

import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import { usePageBuilder } from '../../hooks/usePageBuilder';
import { BlockWrapper } from '../blocks/BlockWrapper';
import { LayoutGrid, Trash2 } from 'lucide-react';

export const Canvas: React.FC = () => {
  const { blocks, removeBlock } = usePageBuilder();

  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/30 min-h-screen overflow-y-auto w-full relative">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #64748b 1px, transparent 0)`,
        backgroundSize: '24px 24px',
      }} />

      <div className="max-w-4xl mx-auto py-8 px-6 lg:px-8 relative z-10">
        {/* Canvas Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">Canvas</h2>
            <p className="text-xs text-slate-400 mt-0.5">Design your page layout below</p>
          </div>
          {blocks.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Clear all blocks from the canvas?')) {
                  blocks.forEach(b => removeBlock(b.id));
                }
              }}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-red-500 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100 transition-colors"
            >
              <Trash2 size={13} />
              Clear All
            </button>
          )}
        </div>

        <Droppable droppableId="canvas">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`min-h-[500px] rounded-2xl transition-all duration-300 ${
                snapshot.isDraggingOver
                  ? 'bg-blue-50/60 ring-2 ring-blue-400/50 ring-dashed shadow-inner p-4'
                  : blocks.length > 0 ? 'p-0' : 'p-4'
              }`}
            >
              {blocks.length === 0 ? (
                <div className={`h-[450px] flex flex-col items-center justify-center border-2 border-dashed rounded-2xl transition-all duration-300 ${
                  snapshot.isDraggingOver
                    ? 'border-blue-400 bg-blue-50/40'
                    : 'border-slate-300 bg-white/60'
                }`}>
                  <div className={`w-20 h-20 mb-5 rounded-2xl flex items-center justify-center transition-colors pulse-subtle ${
                    snapshot.isDraggingOver
                      ? 'bg-blue-100 text-blue-500'
                      : 'bg-slate-100 text-slate-400'
                  }`}>
                    <LayoutGrid size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-700 mb-2">
                    {snapshot.isDraggingOver ? 'Drop it here!' : 'Build Your Page'}
                  </h3>
                  <p className="max-w-sm text-center text-slate-400 text-sm leading-relaxed">
                    {snapshot.isDraggingOver
                      ? 'Release to add this block to your canvas'
                      : 'Drag and drop blocks from the sidebar to start creating your layout. Arrange, edit, and customize each block.'}
                  </p>
                </div>
              ) : (
                blocks.map((block, index) => (
                  <Draggable key={block.id} draggableId={block.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`mb-4 outline-none block-enter ${snapshot.isDragging ? 'z-50 relative' : ''}`}
                        style={{ ...provided.draggableProps.style }}
                      >
                        <BlockWrapper
                          block={block}
                          dragHandleProps={provided.dragHandleProps!}
                          isDragging={snapshot.isDragging}
                        />
                      </div>
                    )}
                  </Draggable>
                ))
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  );
};

import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import { Type, Image, Heading1, FileText, LayoutGrid, Sparkles } from 'lucide-react';
import { usePageBuilder } from '../../hooks/usePageBuilder';

const blockTemplates = [
  { type: 'header', icon: Heading1, label: 'Header', description: 'Title or heading text', color: 'from-violet-500 to-indigo-600', bgColor: 'bg-violet-50', textColor: 'text-violet-600' },
  { type: 'text', icon: Type, label: 'Text', description: 'Rich paragraph content', color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
  { type: 'image', icon: Image, label: 'Image', description: 'Display an image', color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-50', textColor: 'text-amber-600' },
  { type: 'markdown', icon: FileText, label: 'Markdown', description: 'Formatted markdown', color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-50', textColor: 'text-emerald-600' },
];

export const Sidebar: React.FC = () => {
  const { blocks } = usePageBuilder();

  return (
    <div className="w-72 bg-white border-r border-slate-200/80 h-screen flex flex-col shadow-sm z-10 sticky top-0">
      {/* App Header */}
      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <LayoutGrid size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 tracking-tight">PageCraft</h1>
            <p className="text-[11px] text-slate-400 font-medium">Drag & Drop Builder</p>
          </div>
        </div>
      </div>

      {/* Block Counter */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Components
          </p>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">
            <Sparkles size={10} />
            <span className="text-[10px] font-bold">{blocks.length} on canvas</span>
          </div>
        </div>
      </div>

      {/* Draggable Palette */}
      <div className="flex-1 px-4 pb-4 overflow-y-auto">
        <Droppable droppableId="sidebar-palette" isDropDisabled={true}>
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="flex flex-col gap-2.5 mt-2"
            >
              {blockTemplates.map((template, index) => {
                const Icon = template.icon;
                return (
                  <Draggable
                    key={`template-${template.type}`}
                    draggableId={`template-${template.type}`}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <React.Fragment>
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-grab active:cursor-grabbing transition-all duration-200 ${
                            snapshot.isDragging
                              ? 'bg-white border-blue-300 shadow-xl shadow-blue-100/50 rotate-2 scale-105'
                              : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5'
                          }`}
                        >
                          <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${template.bgColor} ${template.textColor} flex-shrink-0`}>
                            <Icon size={20} strokeWidth={2} />
                          </div>
                          <div className="min-w-0">
                            <span className="block font-semibold text-sm text-slate-800">{template.label}</span>
                            <span className="block text-[11px] text-slate-400 mt-0.5">{template.description}</span>
                          </div>
                        </div>
                        {/* Clone left behind while dragging */}
                        {snapshot.isDragging && (
                          <div className="flex items-center gap-3 p-3.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 opacity-40">
                            <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${template.bgColor} ${template.textColor} flex-shrink-0`}>
                              <Icon size={20} strokeWidth={2} />
                            </div>
                            <div className="min-w-0">
                              <span className="block font-semibold text-sm text-slate-800">{template.label}</span>
                              <span className="block text-[11px] text-slate-400 mt-0.5">{template.description}</span>
                            </div>
                          </div>
                        )}
                      </React.Fragment>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100 bg-gradient-to-b from-white to-slate-50">
        <div className="text-center">
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Drag blocks to the canvas<br/>to build your page.
          </p>
        </div>
      </div>
    </div>
  );
};

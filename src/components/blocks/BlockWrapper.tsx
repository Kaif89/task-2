import React, { useState } from 'react';
import type { DraggableProvidedDragHandleProps } from '@hello-pangea/dnd';
import { GripVertical, Trash2, Settings2, Check, Heading1, Type, Image, FileText } from 'lucide-react';
import type { CanvasBlock } from '../../types';
import { usePageBuilder } from '../../hooks/usePageBuilder';

import { HeaderRenderer, HeaderEditor } from './HeaderBlock';
import { TextRenderer, TextEditor } from './TextBlock';
import { ImageRenderer, ImageEditor } from './ImageBlock';
import { MarkdownRenderer, MarkdownEditor } from './MarkdownBlock';

interface Props {
  block: CanvasBlock;
  dragHandleProps: DraggableProvidedDragHandleProps;
  isDragging: boolean;
}

const blockMeta = {
  header: { icon: Heading1, label: 'Header', accent: 'bg-violet-500', badge: 'bg-violet-50 text-violet-600' },
  text: { icon: Type, label: 'Text', accent: 'bg-blue-500', badge: 'bg-blue-50 text-blue-600' },
  image: { icon: Image, label: 'Image', accent: 'bg-amber-500', badge: 'bg-amber-50 text-amber-600' },
  markdown: { icon: FileText, label: 'Markdown', accent: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-600' },
};

export const BlockWrapper: React.FC<Props> = ({ block, dragHandleProps, isDragging }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { removeBlock } = usePageBuilder();
  const meta = blockMeta[block.type];
  const Icon = meta.icon;

  const renderOutput = () => {
    switch (block.type) {
      case 'header':
        return <HeaderRenderer block={block} />;
      case 'text':
        return <TextRenderer block={block} />;
      case 'image':
        return <ImageRenderer block={block} />;
      case 'markdown':
        return <MarkdownRenderer block={block} />;
      default:
        return <div>Unknown block type</div>;
    }
  };

  const renderEditor = () => {
    switch (block.type) {
      case 'header':
        return <HeaderEditor block={block} onClose={() => setIsEditing(false)} />;
      case 'text':
        return <TextEditor block={block} onClose={() => setIsEditing(false)} />;
      case 'image':
        return <ImageEditor block={block} onClose={() => setIsEditing(false)} />;
      case 'markdown':
        return <MarkdownEditor block={block} onClose={() => setIsEditing(false)} />;
      default:
        return <div>No editor available</div>;
    }
  };

  return (
    <div
      className={`group relative rounded-2xl border bg-white transition-all duration-200 overflow-hidden ${
        isDragging
          ? 'shadow-2xl shadow-blue-200/40 border-blue-400 rotate-1 scale-[1.02]'
          : isEditing
            ? 'shadow-lg border-blue-200 ring-2 ring-blue-100'
            : 'shadow-sm border-slate-200/80 hover:border-slate-300 hover:shadow-md'
      }`}
    >
      {/* Top accent bar */}
      <div className={`h-1 ${meta.accent} opacity-60`} />
      
      {/* Toolbar */}
      <div className={`flex items-center justify-between px-4 py-2 border-b border-slate-100 bg-slate-50/50 transition-opacity ${
        isEditing || isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      }`}>
        <div className="flex items-center gap-2">
          {/* Drag Handle */}
          <div
            {...dragHandleProps}
            className="p-1.5 rounded-md text-slate-400 hover:text-blue-500 hover:bg-blue-50 cursor-grab active:cursor-grabbing transition-colors"
            title="Drag to reorder"
          >
            <GripVertical size={16} />
          </div>
          {/* Block type label */}
          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold ${meta.badge}`}>
            <Icon size={12} />
            {meta.label}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`p-1.5 rounded-md transition-all ${
              isEditing
                ? 'bg-green-500 text-white hover:bg-green-600 shadow-sm'
                : 'text-slate-400 hover:text-blue-500 hover:bg-blue-50'
            }`}
            title={isEditing ? 'Save changes' : 'Edit block'}
          >
            {isEditing ? <Check size={14} /> : <Settings2 size={14} />}
          </button>
          <button
            onClick={() => removeBlock(block.id)}
            className="p-1.5 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            title="Remove block"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6">
        {isEditing ? (
          <div className="fade-in">
            {renderEditor()}
          </div>
        ) : (
          <div className="w-full">
            {renderOutput()}
          </div>
        )}
      </div>
    </div>
  );
};

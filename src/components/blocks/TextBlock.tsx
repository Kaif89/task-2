import React from 'react';
import type { TextBlock } from '../../types';
import { usePageBuilder } from '../../hooks/usePageBuilder';

interface Props {
  block: TextBlock;
  onClose?: () => void;
}

const alignMap = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export const TextRenderer: React.FC<{ block: TextBlock }> = ({ block }) => {
  const { config } = block;
  
  // Use div to preserve line breaks from textarea
  return (
    <div className={`text-slate-600 leading-relaxed whitespace-pre-wrap ${alignMap[config.align]}`}>
      {config.text || 'Empty text block...'}
    </div>
  );
};

export const TextEditor: React.FC<Props> = ({ block, onClose: _ }) => {
  const { updateBlock } = usePageBuilder();
  const { config } = block;

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Content</label>
        <textarea
          value={config.text}
          onChange={(e) => updateBlock(block.id, { text: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[150px] resize-y"
          placeholder="Enter your text here..."
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Alignment</label>
        <div className="flex bg-slate-100 p-1 rounded-md max-w-[250px]">
          {(['left', 'center', 'right'] as const).map((align) => (
            <button
              key={align}
              onClick={() => updateBlock(block.id, { align })}
              className={`flex-1 py-1 px-2 rounded text-sm font-medium transition-all ${
                config.align === align
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {align.charAt(0).toUpperCase() + align.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

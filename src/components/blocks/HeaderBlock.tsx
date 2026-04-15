import React from 'react';
import type { HeaderBlock } from '../../types';
import { usePageBuilder } from '../../hooks/usePageBuilder';

interface Props {
  block: HeaderBlock;
  onClose?: () => void;
}

const alignMap = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const levelMap = {
  h1: 'text-4xl font-extrabold text-slate-900',
  h2: 'text-3xl font-bold text-slate-800',
  h3: 'text-2xl font-bold text-slate-800',
  h4: 'text-xl font-semibold text-slate-700',
  h5: 'text-lg font-semibold text-slate-700',
  h6: 'text-base font-semibold text-slate-700',
};

export const HeaderRenderer: React.FC<{ block: HeaderBlock }> = ({ block }) => {
  const { config } = block;
  const Tag = config.level as any;
  const classes = `${levelMap[config.level]} ${alignMap[config.align]}`;

  return <Tag className={classes}>{config.text}</Tag>;
};

export const HeaderEditor: React.FC<Props> = ({ block, onClose: _ }) => {
  const { updateBlock } = usePageBuilder();
  const { config } = block;

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Header Text</label>
        <input
          type="text"
          value={config.text}
          onChange={(e) => updateBlock(block.id, { text: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter header text"
        />
      </div>
      
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 mb-1">Level</label>
          <select
            value={config.level}
            onChange={(e) => updateBlock(block.id, { level: e.target.value as any })}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="h1">H1 - Page Title</option>
            <option value="h2">H2 - Section Heading</option>
            <option value="h3">H3 - Sub-heading</option>
            <option value="h4">H4 - Paragraph Heading</option>
            <option value="h5">H5 - Small Heading</option>
            <option value="h6">H6 - Tiny Heading</option>
          </select>
        </div>
        
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 mb-1">Alignment</label>
          <div className="flex bg-slate-100 p-1 rounded-md">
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
    </div>
  );
};

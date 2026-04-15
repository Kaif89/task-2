import React, { useMemo } from 'react';
import { marked } from 'marked';
import type { MarkdownBlock } from '../../types';
import { usePageBuilder } from '../../hooks/usePageBuilder';

interface Props {
  block: MarkdownBlock;
  onClose?: () => void;
}

export const MarkdownRenderer: React.FC<{ block: MarkdownBlock }> = ({ block }) => {
  const { config } = block;
  
  const htmlContent = useMemo(() => {
    try {
      return marked.parse(config.content || '');
    } catch (e) {
      return '<p>Error parsing markdown</p>';
    }
  }, [config.content]);

  return (
    <div 
      className="prose prose-slate max-w-none 
                 prose-headings:font-bold prose-headings:text-slate-800
                 prose-a:text-blue-600 hover:prose-a:text-blue-500
                 prose-img:rounded-lg prose-img:shadow-sm"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};

export const MarkdownEditor: React.FC<Props> = ({ block, onClose: _ }) => {
  const { updateBlock } = usePageBuilder();
  const { config } = block;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="block text-sm font-medium text-slate-700">Markdown Content</label>
          <a href="https://www.markdownguide.org/cheat-sheet/" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 hover:underline">
            Markdown Guide
          </a>
        </div>
        <textarea
          value={config.content}
          onChange={(e) => updateBlock(block.id, { content: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[250px] resize-y font-mono text-sm"
          placeholder="# Hello World\n\nWrite some **bold** or *italic* text..."
        />
      </div>
    </div>
  );
};

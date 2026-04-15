import React from 'react';
import type { ImageBlock } from '../../types';
import { usePageBuilder } from '../../hooks/usePageBuilder';

interface Props {
  block: ImageBlock;
  onClose?: () => void;
}

export const ImageRenderer: React.FC<{ block: ImageBlock }> = ({ block }) => {
  const { config } = block;
  
  return (
    <div className="flex flex-col items-center">
      {config.url ? (
        <figure className="relative max-w-full overflow-hidden rounded-lg group">
          <img 
            src={config.url} 
            alt={config.alt} 
            className="w-full h-auto object-cover max-h-[600px] transition-transform duration-500 group-hover:scale-[1.02]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/600x400/f1f5f9/94a3b8?text=Invalid+Image+URL';
            }}
          />
          {config.caption && (
            <figcaption className="text-center text-sm text-slate-500 mt-3 italic">
              {config.caption}
            </figcaption>
          )}
        </figure>
      ) : (
        <div className="w-full h-64 bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300">
          <span className="text-slate-400">No Image Provided</span>
        </div>
      )}
    </div>
  );
};

export const ImageEditor: React.FC<Props> = ({ block, onClose: _ }) => {
  const { updateBlock } = usePageBuilder();
  const { config } = block;

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
        <input
          type="text"
          value={config.url}
          onChange={(e) => updateBlock(block.id, { url: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="https://example.com/image.jpg"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Alternative Text (Alt)</label>
        <input
          type="text"
          value={config.alt}
          onChange={(e) => updateBlock(block.id, { alt: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Describe the image for accessibility"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Caption (Optional)</label>
        <input
          type="text"
          value={config.caption || ''}
          onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Add a figure caption"
        />
      </div>
    </div>
  );
};

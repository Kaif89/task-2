import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from './useLocalStorage';
import type { CanvasBlock, BlockType } from '../types';

interface PageBuilderContextType {
  blocks: CanvasBlock[];
  addBlock: (type: BlockType, index?: number) => void;
  updateBlock: (id: string, config: any) => void;
  removeBlock: (id: string) => void;
  moveBlock: (sourceIndex: number, destinationIndex: number) => void;
}

const PageBuilderContext = createContext<PageBuilderContextType | undefined>(undefined);

export const usePageBuilder = () => {
  const context = useContext(PageBuilderContext);
  if (!context) {
    throw new Error('usePageBuilder must be used within a PageBuilderProvider');
  }
  return context;
};

interface ProviderProps {
  children: ReactNode;
}

const getDefaultConfig = (type: BlockType) => {
  switch (type) {
    case 'header':
      return { text: 'New Header', level: 'h2', align: 'left' };
    case 'text':
      return { text: 'Add your text here...', align: 'left' };
    case 'image':
      return { url: 'https://images.unsplash.com/photo-1506744626753-1fa44dfbb7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Sample Image' };
    case 'markdown':
      return { content: '### Markdown\n\nWrite **markdown** here.' };
    default:
      return {};
  }
};

export const PageBuilderProvider: React.FC<ProviderProps> = ({ children }) => {
  const [blocks, setBlocks] = useLocalStorage<CanvasBlock[]>('page-builder-blocks', []);

  const addBlock = (type: BlockType, index?: number) => {
    const newBlock = {
      id: uuidv4(),
      type,
      config: getDefaultConfig(type),
    } as CanvasBlock;

    setBlocks((prev) => {
      const newBlocks = [...prev];
      if (typeof index === 'number') {
        newBlocks.splice(index, 0, newBlock);
      } else {
        newBlocks.push(newBlock);
      }
      return newBlocks;
    });
  };

  const updateBlock = (id: string, config: any) => {
    setBlocks((prev) =>
      prev.map((block) => (block.id === id ? { ...block, config: { ...block.config, ...config } } : block))
    );
  };

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((block) => block.id !== id));
  };

  const moveBlock = (sourceIndex: number, destinationIndex: number) => {
    setBlocks((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(sourceIndex, 1);
      result.splice(destinationIndex, 0, removed);
      return result;
    });
  };

  return (
    <PageBuilderContext.Provider value={{ blocks, addBlock, updateBlock, removeBlock, moveBlock }}>
      {children}
    </PageBuilderContext.Provider>
  );
};

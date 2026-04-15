export type BlockType = 'header' | 'text' | 'image' | 'markdown';

export interface BaseBlock {
  id: string;
  type: BlockType;
}

export interface HeaderBlock extends BaseBlock {
  type: 'header';
  config: {
    text: string;
    level: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    align: 'left' | 'center' | 'right';
  };
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  config: {
    text: string;
    align: 'left' | 'center' | 'right';
  };
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  config: {
    url: string;
    alt: string;
    caption?: string;
  };
}

export interface MarkdownBlock extends BaseBlock {
  type: 'markdown';
  config: {
    content: string;
  };
}

export type CanvasBlock = HeaderBlock | TextBlock | ImageBlock | MarkdownBlock;

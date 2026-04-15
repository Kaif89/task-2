# PageCraft — Dynamic Drag & Drop Page Builder

<p align="center">
  <strong>A modern, interactive web application for building beautiful personal content pages using drag-and-drop.</strong>
</p>

<p align="center">
  Built with React · TypeScript · Tailwind CSS · @hello-pangea/dnd
</p>

---

## 🎯 Overview

**PageCraft** is a web-based page builder that allows users to dynamically compose content pages by dragging configurable blocks from a sidebar palette onto a visual canvas. Blocks can be reordered, edited inline, and deleted — all with a clean, intuitive interface. Your layout and content persist across sessions using browser `localStorage`.

---

## ✨ Features

### Core Functionality
- **Drag & Drop from Palette** — Drag block templates from the sidebar and drop them onto the canvas at any position.
- **Reorder Blocks** — Drag existing blocks on the canvas to change their vertical order.
- **Inline Configuration** — Click the ⚙️ button on any block to toggle its editor. Edit text, change heading levels, set image URLs, write markdown, and more.
- **Delete Blocks** — Remove individual blocks with the 🗑️ button, or clear the entire canvas at once.
- **Persistent State** — All block data (content, arrangement, configuration) is automatically saved to `localStorage` and restored on page reload.

### Block Types
| Block      | Description                                                    | Configurable Properties            |
|------------|----------------------------------------------------------------|------------------------------------|
| **Header** | Displays heading text (H1–H6) with alignment options           | Text, Heading Level, Alignment     |
| **Text**   | Paragraph content with line-break support                       | Text Content, Alignment            |
| **Image**  | Renders an image from a URL with optional caption               | Image URL, Alt Text, Caption       |
| **Markdown** | Renders GitHub-style markdown with live preview               | Markdown Content                   |

### UI/UX Highlights
- **Color-coded blocks** — Each block type has a unique accent color (violet, blue, amber, emerald) for quick visual identification in both the sidebar palette and on the canvas.
- **Micro-animations** — Smooth entry animations for new blocks, hover effects, drag rotation, and scale transforms during drag operations.
- **Responsive feedback** — The canvas changes its appearance when a block is being dragged over it (dashed ring, background shift).
- **Contextual toolbar** — Block controls (drag handle, edit, delete) appear on hover and stay visible during editing.
- **Premium typography** — Uses the Inter font from Google Fonts for a clean, professional look.
- **Dot-grid canvas background** — Subtle pattern that conveys a design/whiteboard feel.

---

## 🏗️ Architecture & Component Design

### Project Structure

```
src/
├── components/
│   ├── blocks/
│   │   ├── BlockWrapper.tsx     # Universal wrapper: toolbar, edit toggle, meta display
│   │   ├── HeaderBlock.tsx      # Header renderer + inline editor
│   │   ├── TextBlock.tsx        # Text renderer + inline editor
│   │   ├── ImageBlock.tsx       # Image renderer + inline editor
│   │   └── MarkdownBlock.tsx    # Markdown renderer + inline editor
│   └── layout/
│       ├── Sidebar.tsx          # Draggable block palette
│       └── Canvas.tsx           # Droppable canvas area
├── hooks/
│   ├── useLocalStorage.ts       # Generic localStorage sync hook
│   └── usePageBuilder.tsx       # Context provider + state management
├── types/
│   └── index.ts                 # TypeScript type definitions
├── App.tsx                      # Root component: DragDropContext + layout
├── main.tsx                     # Entry point
└── index.css                    # Global styles, animations, Tailwind directives
```

### Component Responsibilities

- **`App.tsx`** — Wraps the entire UI in `PageBuilderProvider` (state) and `DragDropContext` (drag system). Handles the `onDragEnd` callback to determine if a block was added from the palette or reordered within the canvas.

- **`Sidebar`** — Renders 4 block templates inside a `<Droppable isDropDisabled={true}>`. Each template is a `<Draggable>` that acts as a "source" — when dragged, a clone stays in the palette while the original travels to the canvas.

- **`Canvas`** — A single `<Droppable droppableId="canvas">` that renders placed blocks. Shows an empty state with instructional text when no blocks exist, and a visual indicator when a drag is in progress.

- **`BlockWrapper`** — The universal container for every block on the canvas. Manages the edit/view toggle, renders the block-type-specific toolbar badge, and delegates to the correct renderer/editor based on `block.type`.

- **Individual Block Components** — Each block type exports two components:
  - `Renderer` — The read-only display of the block's content.
  - `Editor` — The configuration form shown when editing is toggled on.

---

## 🧠 State Management Strategy

### Architecture

State management uses **React Context + Custom Hooks** without any external state library.

```
PageBuilderProvider (Context)
  └─ useLocalStorage<CanvasBlock[]>('page-builder-blocks', [])
       └─ State syncs to localStorage on every mutation
```

### Key Design Decisions

1. **Single source of truth** — The `blocks` array in Context is the sole representation of the page. Every block's content, type, and position are stored in this array.

2. **Immutable updates** — All state mutations (`addBlock`, `updateBlock`, `removeBlock`, `moveBlock`) create new arrays/objects via spread operators, ensuring React's reconciliation works correctly.

3. **Optimistic persistence** — Changes are written to `localStorage` synchronously via the `useLocalStorage` hook's setter. There is no debounce — every user action is immediately persisted, ensuring no data loss.

4. **Type-safe configurations** — Each block type has a distinct TypeScript interface (`HeaderBlock`, `TextBlock`, `ImageBlock`, `MarkdownBlock`) with a discriminated union (`CanvasBlock`), ensuring type safety across renderers and editors.

### Data Model

```typescript
type BlockType = 'header' | 'text' | 'image' | 'markdown';

interface CanvasBlock {
  id: string;        // UUID v4
  type: BlockType;   // Discriminator
  config: {          // Type-specific configuration
    // Varies by block type
  };
}
```

---

## 💾 Persistence Implementation

### How It Works

1. **`useLocalStorage<T>(key, initialValue)`** — A generic hook that:
   - Reads from `localStorage` on mount to initialize state.
   - Wraps `useState`'s setter to also write to `localStorage` on every update.
   - Handles JSON serialization/deserialization with error recovery.

2. **Usage** — The `PageBuilderProvider` calls:
   ```typescript
   const [blocks, setBlocks] = useLocalStorage<CanvasBlock[]>('page-builder-blocks', []);
   ```
   This means the full block array — including all content, ordering, and configuration — is persisted under the key `page-builder-blocks`.

3. **Verification** — Open DevTools → Application → Local Storage to see the raw JSON. Refresh the page to confirm all blocks and their content are restored.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd pagecraft

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript 6** | Static type safety |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS 3** | Utility-first styling |
| **@hello-pangea/dnd** | Drag and drop (maintained fork of react-beautiful-dnd) |
| **Lucide React** | Icon library |
| **Marked** | Markdown → HTML parser |
| **uuid** | Unique block ID generation |

---

## 🎨 Creative UI/UX Choices

1. **Color-Coded Block System** — Rather than using a monochrome palette, each block type has a distinct color identity (violet for headers, blue for text, amber for images, emerald for markdown). This creates instant visual recognition and makes the sidebar feel playful and inviting.

2. **Contextual Toolbar Pattern** — Instead of using floating modals or side panels for block configuration, editors appear inline within the block itself. This keeps the user's spatial context — they see exactly what they're editing and where it sits in the layout.

3. **Drag Feedback** — Blocks rotate slightly and scale up when being dragged, providing a satisfying physical feel. The canvas shows a dashed blue ring when a block is hovering over it, clearly communicating the drop target.

4. **Progressive Disclosure** — Block controls (edit, delete, drag handle) are hidden by default and appear on hover. This keeps the canvas clean while making controls instantly accessible.

5. **Empty State Design** — The canvas empty state uses a pulsing animation and contextual messaging that changes based on whether a block is currently being dragged ("Drop it here!") or not ("Build Your Page").

---

## 📜 License

MIT © 2026

---

<p align="center">
  Made with ❤️ using React, TypeScript, and Tailwind CSS
</p>
# task-2

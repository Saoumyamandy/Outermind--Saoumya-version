import { createRoot, type Root } from 'react-dom/client';
import '@xyflow/react/dist/style.css';
import './workflow.css';
import Workflow from './Workflow.tsx';

let root: Root | null = null;
export function mount(el: HTMLElement) {
  if (!root) root = createRoot(el);
  root.render(<Workflow />);
}

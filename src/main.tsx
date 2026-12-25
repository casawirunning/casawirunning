import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import HoldMemePage from './components/HoldMemePage.tsx';
import './index.css';

// Flip to false (or remove HoldMemePage) to restore the full Casawi Running site immediately.
const SHOW_HOLD_MEME_PAGE = true;

createRoot(document.getElementById('root')!).render(
  SHOW_HOLD_MEME_PAGE ? <HoldMemePage /> : <App />,
);

// Fonts (Plus Jakarta Sans + Inter) are self-hosted: @font-face in index.css, preloaded in index.html.
import './index.css';

import { createRoot } from 'react-dom/client';
import App from './App';
import { hideSplash } from './lib/splash';

createRoot(document.getElementById('portfolio-root')).render(<App />);

hideSplash();

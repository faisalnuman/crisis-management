import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { TipProvider } from './context/TipProvider.jsx';
import { App } from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TipProvider>
      <App />
    </TipProvider>
  </StrictMode>
);

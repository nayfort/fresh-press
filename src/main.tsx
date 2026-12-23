import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
import PreferencesProvider from './context/PreferencesProvider';
import '@fontsource-variable/manrope';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <PreferencesProvider>
        <App />
      </PreferencesProvider>
    </Router>
  </StrictMode>,
);

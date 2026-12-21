import Metadata from './playground/Metadata';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './core/auth/AuthContext';
import { ChildProvider } from './core/auth/ChildContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import App from './core/App';
import './index.css';

if (import.meta.env.DEV) {
  void import('./missions');
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <Metadata />
        <AuthProvider>
          <ChildProvider>
            <App />
          </ChildProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { isAdminSubdomain } from './lib/domainHelper';
import './index.css';

const rootElement = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Hydrate prerendered public HTML; fall back to client mount on admin subdomain or un-prerendered fallback HTML
if (rootElement && rootElement.firstElementChild && !isAdminSubdomain()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else if (rootElement) {
  ReactDOM.createRoot(rootElement).render(app);
}

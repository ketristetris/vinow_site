import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import { LanguageProvider } from './i18n/LanguageContext';
import App from './App';

const themeParam = new URLSearchParams(window.location.search).get('theme');
if (themeParam === 'ice' || themeParam === 'midnight-ice') {
  document.documentElement.setAttribute('data-theme', 'midnight-ice');
} else if (themeParam === 'espresso') {
  document.documentElement.removeAttribute('data-theme');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);

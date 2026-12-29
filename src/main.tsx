import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GuideProgressProvider } from './hooks/useGuideProgress';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GuideProgressProvider>
      <App />
    </GuideProgressProvider>
  </StrictMode>,
);

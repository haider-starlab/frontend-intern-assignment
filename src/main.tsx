import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { startMocks } from './mock';
import { App } from './App';
import { ErrorBoundary } from './app/ErrorBoundary';
import './styles/global.css';

async function bootstrap(): Promise<void> {
  // The mock API must be intercepting before the first request goes out.
  await startMocks();

  const container = document.getElementById('root');
  if (!container) throw new Error('#root not found');

  createRoot(container).render(
    <StrictMode>
      {/* Outermost, so a crash in the router or the layout is still caught. */}
      <ErrorBoundary>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ErrorBoundary>
    </StrictMode>,
  );
}

void bootstrap();

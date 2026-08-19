import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Rendered instead of the default panel when provided. */
  fallback?: (error: Error, reset: () => void) => ReactNode;
}

interface State {
  error: Error | null;
}

const btn = 'rounded-sm px-6 py-2 font-semibold';

/**
 * Top-level error boundary. Render errors anywhere below this become a panel
 * with a recovery path rather than a blank page.
 *
 * Note this catches *render* errors only — React boundaries do not see errors
 * thrown in event handlers or in async code. Failed requests are handled at the
 * query layer instead (see ErrorState), which is why both mechanisms exist.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Stands in for a real reporter (Sentry et al).
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  reset = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;

    if (this.props.fallback) return this.props.fallback(error, this.reset);

    return (
      <div className="grid min-h-[60vh] place-items-center p-6" role="alert">
        <div className="max-w-lg rounded-lg border border-line border-t-4 border-t-critical bg-surface p-8 shadow-sm">
          <h1 className="mb-3 text-xl font-bold">Something went wrong</h1>
          <p className="mb-4 text-muted">
            The console hit an unexpected error and stopped rendering this view. Your field devices
            are unaffected — this is a display fault only.
          </p>
          <pre className="mb-6 overflow-x-auto rounded-sm bg-critical-soft p-3 font-mono text-[13px] text-critical">
            {error.message}
          </pre>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={`${btn} border border-accent bg-accent text-white hover:bg-accent-hover`}
              onClick={this.reset}
            >
              Try again
            </button>
            <button
              type="button"
              className={`${btn} border border-line-strong bg-surface hover:bg-sunken`}
              onClick={() => window.location.reload()}
            >
              Reload the console
            </button>
          </div>
        </div>
      </div>
    );
  }
}

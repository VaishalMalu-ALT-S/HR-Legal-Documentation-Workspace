import React from 'react';
import { Button } from './ui/button';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'An unexpected rendering error occurred.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-rose-700">
                Studio Recovery
              </div>
              <h1 className="text-base font-semibold text-slate-900 mt-1">
                Something went wrong
              </h1>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {this.state.message}
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <Button onClick={() => window.location.reload()}>
                Reload Studio
              </Button>
              <Button
                variant="secondary"
                onClick={() => this.setState({ hasError: false, message: '' })}
              >
                Try Again
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

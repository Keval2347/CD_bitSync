import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  title?: string;
  fallbackMessage?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected rendering error.',
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full min-h-[220px] w-full items-center justify-center bg-[#F7F6F2] p-6 text-[#18181B]">
          <div className="max-w-md rounded-xl border border-[#E5E2DC] bg-white p-5 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wide text-[#991B1B]">
              {this.props.title ?? 'Something went wrong'}
            </div>
            <p className="text-xs text-[#64625D]">
              {this.props.fallbackMessage ??
                'TerraMargin hit an unexpected error displaying this view. Your data has not been lost.'}
            </p>
            <div className="rounded-md bg-[#F7F6F2] px-2.5 py-1.5 text-[11px] font-mono text-[#18181B]">
              {this.state.errorMessage}
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="rounded-lg bg-[#18181B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#27272A]"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

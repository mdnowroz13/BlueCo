'use client';

import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, Lock } from 'lucide-react';
import { ApiError } from '../lib/api';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | ApiError | null;
}

export class TableErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error | ApiError): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Table Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const isPermissionError = this.state.error instanceof ApiError && (this.state.error.status === 403 || this.state.error.status === 401);
      const Icon = isPermissionError ? Lock : AlertTriangle;
      const title = isPermissionError ? 'Access Denied' : 'Unable to Load Data';
      const message = this.state.error?.message || 'An unexpected error occurred while fetching the data.';

      return (
        <div className="bg-white rounded-[28px] border border-slate-100 shadow-sm overflow-hidden p-20 flex flex-col items-center">
          <Icon size={48} className="text-slate-200 mb-4" />
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          <p className="text-slate-400 font-bold mt-2 text-center max-w-md">{message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mx-auto mt-6 flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition hover:bg-slate-200"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

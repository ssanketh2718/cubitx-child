import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props { children: ReactNode; }
interface State { hasError: boolean; error: Error | null; }

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false, error: null };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F5] text-[#142033] flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-white border border-[#142033]/10 shadow-sm p-8 rounded-3xl max-w-md w-full space-y-4">
            <img src="/cubitx-icon.png" alt="CubitX" width="48" height="48" className="mx-auto rounded-xl" />
            <h2 className="text-xl font-extrabold text-[#142033]">Oops — this page hit a snag</h2>
            <p className="text-sm text-[#586579]">
              Your saved work is safe. Reload to continue, or return to the home page.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-[#142033] text-white rounded-full text-sm font-bold hover:opacity-90 transition"
              >
                Reload page
              </button>
              <button
                onClick={() => { window.location.href = '/'; }}
                className="px-5 py-2.5 bg-[#EEF2FF] text-[#142033] rounded-full text-sm font-bold hover:opacity-90 transition"
              >
                Go home
              </button>
            </div>
            <p className="text-xs text-[#6B7280] pt-2">
              Still stuck? Email <a className="underline" href="mailto:hello@cubitx.in">hello@cubitx.in</a>
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
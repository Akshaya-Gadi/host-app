import { Component, lazy, Suspense, useState, type ErrorInfo, type ReactNode } from 'react';
import Header, { type RouteId } from 'mfe-header';

const Dashboard = lazy(() => import('mfe-dashboard'));
const Profile = lazy(() => import('mfe-profile'));

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Module crashed:', error, info);
  }
  render() {
    if (this.state.error) {
      return <div className="p-4 text-red-600">Module failed: {this.state.error.message}</div>;
    }
    return this.props.children;
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteId>('dashboard');

  return (
    <div className="min-h-screen bg-slate-100">
      <Header appName="Demo App" currentRoute={route} onNavigate={setRoute} />
      <main>
        <ErrorBoundary key={route}>
          <Suspense fallback={<p className="p-6 text-slate-500">Loading...</p>}>
            {route === 'dashboard' && <Dashboard user={{ name: 'Alex' }} />}
            {route === 'profile' && <Profile />}
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

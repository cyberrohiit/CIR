import React, { useState, Component } from 'react';
import { SecurityProvider } from './context/SecurityContext';
import BackgroundVideo from './components/common/BackgroundVideo';
import Navbar from './components/common/Navbar';
import AlertTicker from './components/common/AlertTicker';
import AuthModal from './components/common/AuthModal';
import OrbitShowcaseSection from './components/common/OrbitShowcaseSection';
import Footer from './components/common/Footer';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import UserDirectoryPage from './pages/UserDirectoryPage';

// Root Error Boundary Component to capture & display exact error trace if any component fails
class RootErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('CyberShield Root Error Catch:', error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#060a14] text-white flex flex-col items-center justify-center p-6 text-left">
          <div className="max-w-2xl w-full p-8 rounded-3xl bg-slate-900 border border-rose-500/50 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500/20 border border-rose-500 text-rose-400 flex items-center justify-center text-xl font-bold font-mono shrink-0">
                !
              </div>
              <div>
                <h2 className="text-xl font-bold text-white font-heading">CyberShield Runtime Exception Diagnostic</h2>
                <p className="text-slate-400 text-xs font-mono">Detailed component stack trace captured</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-rose-300 overflow-x-auto space-y-2">
              <div className="font-bold text-rose-400">{this.state.error?.toString()}</div>
              {this.state.errorInfo?.componentStack && (
                <pre className="text-[10px] text-slate-400 whitespace-pre-wrap">
                  {this.state.errorInfo.componentStack}
                </pre>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs uppercase font-mono shadow-lg hover:bg-cyan-400 transition-all cursor-pointer"
              >
                Reload Application
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'admin' | 'users'

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#060a14] text-slate-100 w-full overflow-x-hidden relative">
      {/* Fixed Fullsite Background Video */}
      <BackgroundVideo />

      {/* Foreground Content Wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Breach Alert Ticker */}
        <AlertTicker />

        {/* Main Top Navigation */}
        <Navbar activeTab={activeTab} setActiveTab={handleTabChange} />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-4">
          {activeTab === 'dashboard' && <DashboardPage setActiveTab={handleTabChange} />}
          {activeTab === 'admin' && <AdminPage />}
          {activeTab === 'users' && <UserDirectoryPage />}

          {/* OrbitImages Cybersecurity Showcase on top of Footer */}
          <OrbitShowcaseSection />
        </main>

        {/* Modal Authentication Window */}
        <AuthModal />

        {/* Modern Cyber Footer */}
        <Footer setActiveTab={handleTabChange} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RootErrorBoundary>
      <SecurityProvider>
        <AppContent />
      </SecurityProvider>
    </RootErrorBoundary>
  );
}

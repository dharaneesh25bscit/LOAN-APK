import { useState } from 'react';
import { Navbar } from './components';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AwarenessPage from './pages/AwarenessPage';
import BorrowingGuidePage from './pages/BorrowingGuidePage';
import DashboardPage from './pages/DashboardPage';
import HelpCenterPage from './pages/HelpCenterPage';
import LandingPage from './pages/LandingPage';
import LibraryPage from './pages/LibraryPage';
import LoginPage from './pages/LoginPage';
import QuizPage from './pages/QuizPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  const [page, setPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [completedItems, setCompletedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('loanwise_progress');
      return saved ? JSON.parse(saved) : ['emi-basics'];
    } catch {
      return ['emi-basics'];
    }
  });

  const toggleProgress = (id) => {
    setCompletedItems((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem('loanwise_progress', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const resetProgress = () => {
    setCompletedItems([]);
    try {
      localStorage.removeItem('loanwise_progress');
    } catch {
      // ignore storage errors
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPage('landing');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-50">
      <Navbar
        currentPage={page}
        onNavigate={setPage}
        user={user}
        onLogout={handleLogout}
      />

      <div className="flex-1">
        {page === 'dashboard' && (
          <DashboardPage
            user={user}
            onNavigate={setPage}
            completedItems={completedItems}
            onToggleProgress={toggleProgress}
            onResetProgress={resetProgress}
          />
        )}

        {page === 'awareness' && <AwarenessPage onNavigate={setPage} />}

        {page === 'guide' && <BorrowingGuidePage onNavigate={setPage} />}

        {page === 'library' && (
          <LibraryPage
            onNavigate={setPage}
            completedItems={completedItems}
            onToggleProgress={toggleProgress}
          />
        )}

        {page === 'quiz' && <QuizPage onNavigate={setPage} />}

        {page === 'help' && <HelpCenterPage onNavigate={setPage} />}

        {page === 'admin' && <AdminDashboardPage onNavigate={setPage} />}

        {page === 'login' && (
          <LoginPage
            onBack={() => setPage('landing')}
            onRegister={() => setPage('register')}
            onLoginSuccess={(email) => {
              setUser({ email });
              setPage('dashboard');
            }}
          />
        )}

        {page === 'register' && (
          <RegisterPage
            onBack={() => setPage('landing')}
            onRegisterSuccess={(email) => {
              setUser({ email });
              setPage('dashboard');
            }}
          />
        )}

        {page === 'landing' && (
          <LandingPage onGetStarted={() => setPage('dashboard')} />
        )}
      </div>
    </div>
  );
}

export default App;

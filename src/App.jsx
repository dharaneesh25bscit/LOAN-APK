import { useState } from 'react';
import { Navbar } from './components';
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
          <DashboardPage user={user} onNavigate={setPage} />
        )}

        {page === 'awareness' && <AwarenessPage onNavigate={setPage} />}

        {page === 'guide' && <BorrowingGuidePage onNavigate={setPage} />}

        {page === 'library' && <LibraryPage onNavigate={setPage} />}

        {page === 'quiz' && <QuizPage onNavigate={setPage} />}

        {page === 'help' && <HelpCenterPage onNavigate={setPage} />}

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

import { useState } from 'react';
import { Navbar } from './components';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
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
        {page === 'login' && (
          <LoginPage
            onBack={() => setPage('landing')}
            onRegister={() => setPage('register')}
            onLoginSuccess={(email) => {
              setUser({ email });
              setPage('landing');
            }}
          />
        )}

        {page === 'register' && (
          <RegisterPage
            onBack={() => setPage('landing')}
            onRegisterSuccess={(email) => {
              setUser({ email });
              setPage('landing');
            }}
          />
        )}

        {page === 'landing' && (
          <LandingPage onGetStarted={() => setPage('login')} />
        )}
      </div>
    </div>
  );
}

export default App;

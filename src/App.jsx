import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  const [page, setPage] = useState('landing');

  if (page === 'login') {
    return (
      <LoginPage
        onBack={() => setPage('landing')}
        onRegister={() => setPage('register')}
      />
    );
  }

  if (page === 'register') {
    return <RegisterPage onBack={() => setPage('landing')} />;
  }

  return <LandingPage onGetStarted={() => setPage('login')} />;
}

export default App;

import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  const [page, setPage] = useState('landing');

  if (page === 'register') {
    return <RegisterPage onBack={() => setPage('landing')} />;
  }

  return <LandingPage onGetStarted={() => setPage('register')} />;
}

export default App;

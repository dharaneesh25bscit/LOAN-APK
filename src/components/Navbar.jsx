import { useState } from 'react';
import Button from './Button';

export default function Navbar({ currentPage, onNavigate, user, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'awareness', label: 'Awareness' },
    { id: 'guide', label: 'Guide' },
    { id: 'library', label: 'Library' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'help', label: 'Help' },
    { id: 'admin', label: 'Admin' },
    { id: 'login', label: 'Login' },
    { id: 'register', label: 'Register' },
  ];

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-surface-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white font-bold text-lg">
            LW
          </span>
          <span className="text-xl font-bold tracking-tight text-ink-900">
            Loan Wise
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={currentPage === item.id ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </Button>
          ))}

          {user && (
            <div className="ml-3 flex items-center gap-3 pl-3 border-l border-surface-200">
              <span className="text-xs font-medium text-ink-600">
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={onLogout}>
                Logout
              </Button>
            </div>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-ink-600 hover:bg-surface-100"
          aria-label="Toggle navigation menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-surface-200 bg-white px-4 py-3 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                currentPage === item.id
                  ? 'bg-surface-100 text-ink-900'
                  : 'text-ink-600 hover:bg-surface-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          {user && (
            <div className="pt-2 border-t border-surface-100 flex items-center justify-between">
              <span className="text-xs text-ink-600 truncate">{user.email}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onLogout();
                  setMobileOpen(false);
                }}
              >
                Logout
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

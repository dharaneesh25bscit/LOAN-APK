import { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../components';

function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  return errors;
}

export default function LoginPage({ onBack, onRegister }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [forgotMessage, setForgotMessage] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (errors[name]) {
      const nextErrors = validateLogin(updated);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white font-bold text-lg">
              LW
            </span>
            <span className="text-xl font-bold tracking-tight text-ink-900">
              Loan Wise
            </span>
          </div>
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack}>
              ← Back to Home
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>
              Sign in to your Loan Wise account to manage your loans.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {submitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
                <p className="text-sm font-semibold text-emerald-800">
                  Signed in as {form.email}
                </p>
                <p className="mt-1 text-xs text-emerald-700">
                  Frontend validation passed (no backend connected).
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ email: '', password: '' });
                    setErrors({});
                  }}
                >
                  Sign out
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-sm font-medium text-ink-900 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-ink-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                      errors.email ? 'border-rose-500' : 'border-surface-200'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="login-password"
                      className="block text-sm font-medium text-ink-900"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotMessage(true)}
                      className="text-xs font-medium text-brand-600 hover:text-brand-700 cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className={`w-full rounded-xl border px-3.5 py-2.5 pr-16 text-sm text-ink-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                        errors.password ? 'border-rose-500' : 'border-surface-200'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-3 flex items-center text-xs font-medium text-ink-500 hover:text-ink-900 cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                {forgotMessage && (
                  <p className="rounded-lg bg-brand-50 px-3 py-2 text-xs text-brand-700">
                    Password reset is unavailable in offline demo mode.
                  </p>
                )}

                <Button type="submit" className="w-full" size="lg">
                  Log In
                </Button>
              </form>
            )}
          </CardContent>

          <CardFooter className="text-center text-xs text-ink-500">
            Don&apos;t have an account?{' '}
            {onRegister ? (
              <button
                type="button"
                onClick={onRegister}
                className="font-semibold text-brand-600 hover:text-brand-700 cursor-pointer"
              >
                Create one
              </button>
            ) : (
              <span className="font-semibold text-brand-600">Create one</span>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

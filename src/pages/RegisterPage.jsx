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

function validateForm({ name, email, password }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Full name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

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

export default function RegisterPage({ onBack }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (errors[name]) {
      const nextErrors = validateForm(updated);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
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
            <CardTitle>Create your account</CardTitle>
            <CardDescription>
              Join Loan Wise to calculate EMIs and track your loan options.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {submitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
                <p className="text-sm font-semibold text-emerald-800">
                  Account created for {form.name}!
                </p>
                <p className="mt-1 text-xs text-emerald-700">
                  We sent a confirmation to {form.email}.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', password: '' });
                    setErrors({});
                  }}
                >
                  Register another account
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-ink-900 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Johnson"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-ink-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                      errors.name ? 'border-rose-500' : 'border-surface-200'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-ink-900 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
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
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-ink-900 mb-1"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 8 characters"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-ink-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                      errors.password ? 'border-rose-500' : 'border-surface-200'
                    }`}
                  />
                  {errors.password && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Create Account
                </Button>
              </form>
            )}
          </CardContent>

          <CardFooter className="text-center text-xs text-ink-500">
            By registering, you agree to Loan Wise&apos;s Terms &amp; Privacy Policy.
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

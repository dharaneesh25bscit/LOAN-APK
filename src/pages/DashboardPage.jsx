import { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components';

const initialModules = [
  {
    id: 'emi-basics',
    title: 'Understanding Principal & Interest',
    category: 'Fundamentals',
    progress: 100,
    completed: true,
  },
  {
    id: 'tenure-impact',
    title: 'EMI Calculation & Tenure Impact',
    category: 'Planning',
    progress: 75,
    completed: false,
  },
  {
    id: 'credit-score',
    title: 'Credit Score & Loan Eligibility',
    category: 'Eligibility',
    progress: 40,
    completed: false,
  },
  {
    id: 'rate-types',
    title: 'Fixed vs. Floating Interest Rates',
    category: 'Comparison',
    progress: 0,
    completed: false,
  },
];

export default function DashboardPage({
  user,
  onNavigate,
  completedItems = [],
  onToggleProgress,
  onResetProgress,
}) {
  const modules = initialModules.map((m) => {
    const completed = completedItems.includes(m.id);
    return {
      ...m,
      completed,
      progress: completed ? 100 : 0,
    };
  });

  const completedCount = modules.filter((m) => m.completed).length;
  const overallProgress = Math.round((completedCount / modules.length) * 100);

  const toggleModule = (id) => {
    if (onToggleProgress) {
      onToggleProgress(id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Learning Dashboard
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            {user
              ? `Welcome back, ${user.email}. Track your financial literacy progress.`
              : 'Track your Loan Wise learning modules and financial literacy progress.'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => onNavigate('landing')}>
            Home
          </Button>
          {onResetProgress && (
            <Button variant="ghost" size="sm" onClick={onResetProgress}>
              Reset Progress
            </Button>
          )}
          {!user && (
            <Button size="sm" onClick={() => onNavigate('login')}>
              Sign In
            </Button>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardDescription>Overall Progress</CardDescription>
            <CardTitle className="text-3xl text-brand-600">
              {overallProgress}%
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-2 rounded-full bg-surface-100 overflow-hidden">
              <div
                className="h-full bg-brand-600 transition-all duration-300"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Modules Completed</CardDescription>
            <CardTitle className="text-3xl">
              {completedCount} / {modules.length}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-ink-500">
              Keep going to complete all Loan Wise fundamentals.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Current Streak</CardDescription>
            <CardTitle className="text-3xl text-emerald-600">3 Days</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-ink-500">
              Consistent learning builds smarter borrowing habits.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Learning Modules */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Modules</CardTitle>
          <CardDescription>
            Mark modules as complete as you finish each topic.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-surface-200 p-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
                    {mod.category}
                  </span>
                  <span className="text-xs text-ink-500">{mod.progress}%</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-ink-900">
                  {mod.title}
                </p>
                <div className="mt-2 w-full max-w-md h-1.5 rounded-full bg-surface-100 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      mod.completed ? 'bg-emerald-500' : 'bg-brand-600'
                    }`}
                    style={{ width: `${mod.progress}%` }}
                  />
                </div>
              </div>

              <Button
                variant={mod.completed ? 'secondary' : 'primary'}
                size="sm"
                onClick={() => toggleModule(mod.id)}
              >
                {mod.completed ? 'Completed ✓' : 'Mark Complete'}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

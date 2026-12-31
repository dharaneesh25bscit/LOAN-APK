import { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components';

const initialContent = [
  {
    id: 'c1',
    title: 'Fake Loan Red Flags Checklist',
    category: 'Scam Identification',
    status: 'Published',
  },
  {
    id: 'c2',
    title: 'RBI Digital Lending Guidelines Summary',
    category: 'RBI Guidelines',
    status: 'Published',
  },
  {
    id: 'c3',
    title: 'Understanding APR & Hidden Charges',
    category: 'Loan Charges',
    status: 'Draft',
  },
];

export default function AdminDashboardPage({ onNavigate }) {
  const [items, setItems] = useState(initialContent);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Scam Identification');

  const stats = [
    { label: 'Total Learners', value: '1,248', note: '+14% this month' },
    { label: 'Published Modules', value: items.filter((i) => i.status === 'Published').length, note: `${items.length} total items` },
    { label: 'Quiz Completions', value: '892', note: '78% average score' },
    { label: 'Scam Reports Logged', value: '64', note: 'Reviewed weekly' },
  ];

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setItems((prev) => [
      {
        id: `c-${Date.now()}`,
        title: newTitle.trim(),
        category: newCategory,
        status: 'Draft',
      },
      ...prev,
    ]);
    setNewTitle('');
  };

  const toggleStatus = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Published' ? 'Draft' : 'Published' }
          : item
      )
    );
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-600/20">
            Admin Panel
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            Monitor platform statistics and manage awareness content.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onNavigate('dashboard')}>
          User Dashboard
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl text-brand-600">
                {stat.value}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ink-500">{stat.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content Management */}
      <Card>
        <CardHeader>
          <CardTitle>Content Management</CardTitle>
          <CardDescription>
            Add new awareness modules, toggle publish status, or remove items.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="New module title..."
              className="flex-1 rounded-xl border border-surface-200 bg-white px-3.5 py-2 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="rounded-xl border border-surface-200 bg-white px-3.5 py-2 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="Scam Identification">Scam Identification</option>
              <option value="RBI Guidelines">RBI Guidelines</option>
              <option value="Loan Charges">Loan Charges</option>
              <option value="Borrower Rights">Borrower Rights</option>
            </select>
            <Button type="submit" size="md">
              Add Content
            </Button>
          </form>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-surface-200 p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-ink-900">{item.title}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    <span className="text-ink-500">{item.category}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-semibold ${
                        item.status === 'Published'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleStatus(item.id)}
                  >
                    {item.status === 'Published' ? 'Unpublish' : 'Publish'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

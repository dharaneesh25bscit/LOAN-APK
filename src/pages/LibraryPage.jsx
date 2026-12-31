import { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components';
import { downloadTextAsPdf } from '../utils/pdfDownload';

const pdfResources = [
  {
    filename: 'Fake-Loan-Red-Flags-Checklist.pdf',
    title: 'Fake Loan Red Flags Checklist',
    description: 'Quick-reference checklist to spot scam loan apps and upfront fee traps.',
    lines: [
      '1. Never pay upfront processing fees via UPI or gift cards.',
      '2. Avoid APK files shared on WhatsApp, Telegram, or SMS.',
      '3. Verify the lender is registered with a regulated bank or NBFC.',
      '4. Never grant contacts, gallery, or call-log permissions.',
      '5. Always review the Annual Percentage Rate (APR) before accepting.',
    ],
  },
  {
    filename: 'RBI-Digital-Lending-Guidelines-Summary.pdf',
    title: 'RBI Digital Lending Guidelines Summary',
    description: 'Key borrower protections under RBI digital lending rules.',
    lines: [
      '1. Direct bank-to-borrower disbursal and repayment (no pass-through).',
      '2. Mandatory Key Fact Statement (KFS) with all-in APR.',
      '3. Cooling-off / look-up period to exit without prepayment penalty.',
      '4. Strict data privacy: no access to contacts or media files.',
    ],
  },
  {
    filename: 'Cybercrime-Reporting-And-Borrower-Rights.pdf',
    title: 'Cybercrime Reporting & Borrower Rights',
    description: 'Official helplines and steps to report fake loan harassment.',
    lines: [
      '1. National Cyber Crime Helpline: 1930 (24/7).',
      '2. Online Portal: cybercrime.gov.in',
      '3. RBI Sachet Portal: sachet.rbi.org.in',
      '4. RBI Integrated Ombudsman: cms.rbi.org.in',
      '5. Preserve screenshots, UPI IDs, and call logs as evidence.',
    ],
  },
];

const articles = [
  {
    id: 'apk-scams',
    title: 'How Fake Loan APKs Spread on Messaging Apps',
    category: 'Scam Identification',
    readTime: '3 min read',
    summary:
      'Learn why fraudsters distribute sideloaded APK files over WhatsApp and SMS, and how to verify official app store listings.',
  },
  {
    id: 'upfront-fees',
    title: 'The Upfront Processing Fee Red Flag',
    category: 'Scam Identification',
    readTime: '2 min read',
    summary:
      'Legitimate lenders never ask for advance UPI transfers or gift cards before disbursing a loan.',
  },
  {
    id: 'apr-vs-flat',
    title: 'Flat Rate vs. Reducing Balance & APR Explained',
    category: 'Loan Charges',
    readTime: '4 min read',
    summary:
      'Understand how Annual Percentage Rate (APR) reveals the true cost of borrowing compared to headline monthly rates.',
  },
  {
    id: 'hidden-penalties',
    title: 'Spotting Prepayment & Bounce Penalties',
    category: 'Loan Charges',
    readTime: '3 min read',
    summary:
      'Check your sanction letter for foreclosure fees, late-payment charges, and penal interest before signing.',
  },
  {
    id: 'kfs-mandate',
    title: 'Your Right to a Key Fact Statement (KFS)',
    category: 'RBI Guidelines',
    readTime: '3 min read',
    summary:
      'RBI rules require digital lenders to provide a standardized KFS with all-in APR and grievance officer details.',
  },
  {
    id: 'cooling-off',
    title: 'Using the RBI Cooling-Off Period',
    category: 'RBI Guidelines',
    readTime: '2 min read',
    summary:
      'Exit a digital loan within the look-up window by paying only the principal and proportionate APR without penalty.',
  },
  {
    id: 'harassment-protection',
    title: 'Protection Against Recovery Harassment',
    category: 'Borrower Rights',
    readTime: '3 min read',
    summary:
      'Recovery agents are prohibited from threatening borrowers or contacting friends, family, and colleagues.',
  },
  {
    id: 'data-privacy',
    title: 'Data Privacy & Minimal App Permissions',
    category: 'Borrower Rights',
    readTime: '3 min read',
    summary:
      'Digital lending apps cannot access your phone contacts, call logs, or media files.',
  },
];

const categories = [
  'All',
  'Scam Identification',
  'Loan Charges',
  'RBI Guidelines',
  'Borrower Rights',
];

export default function LibraryPage({
  onNavigate,
  completedItems = [],
  onToggleProgress,
}) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const readCount = articles.filter((a) => completedItems.includes(a.id)).length;
  const readPercent = Math.round((readCount / articles.length) * 100);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-600/20">
            Learning Library
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Awareness Learning Library
          </h1>
          <p className="mt-1 text-sm text-ink-600 max-w-2xl">
            Search and filter guides on fake loan scams, borrower rights, loan charges, and RBI guidelines.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onNavigate('dashboard')}>
          Dashboard
        </Button>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search topics, keywords, or categories..."
          className="w-full max-w-lg rounded-xl border border-surface-200 bg-white px-4 py-2.5 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredArticles.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center space-y-3">
            <p className="text-sm font-medium text-ink-700">
              No articles matched your search.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => {
            const isRead = completedItems.includes(article.id);
            return (
              <Card key={article.id}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-semibold text-brand-700">
                      {article.category}
                    </span>
                    <span className="text-ink-500">{article.readTime}</span>
                  </div>
                  <CardTitle className="mt-2 text-base">{article.title}</CardTitle>
                  <CardDescription className="mt-1">
                    {article.summary}
                  </CardDescription>
                </CardHeader>
                {onToggleProgress && (
                  <CardContent>
                    <Button
                      variant={isRead ? 'secondary' : 'outline'}
                      size="sm"
                      onClick={() => onToggleProgress(article.id)}
                    >
                      {isRead ? 'Read ✓' : 'Mark as Read'}
                    </Button>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Downloadable PDF Notes */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          Downloadable Fake Loan Awareness PDF Notes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pdfResources.map((pdf) => (
            <Card key={pdf.filename}>
              <CardHeader>
                <CardTitle className="text-base">{pdf.title}</CardTitle>
                <CardDescription className="mt-1">
                  {pdf.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    downloadTextAsPdf(pdf.filename, pdf.title, pdf.lines)
                  }
                >
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

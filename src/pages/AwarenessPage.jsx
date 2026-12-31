import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components';

const redFlags = [
  {
    title: 'Upfront Processing Fees',
    description:
      'Legitimate lenders deduct fees from the loan amount or include them in official terms—never ask for advance payment via UPI or gift cards.',
  },
  {
    title: 'Guaranteed Instant Approval',
    description:
      'Promises of "100% guaranteed approval" with zero credit or income verification are a classic sign of predatory or fraudulent apps.',
  },
  {
    title: 'Excessive App Permissions',
    description:
      'Be cautious of loan apps requesting access to your contacts, gallery, or call logs—scammers use these for harassment.',
  },
  {
    title: 'Unsolicited Links & Pressure',
    description:
      'Avoid clicking unknown SMS or WhatsApp loan links that pressure you to act immediately before reading the terms.',
  },
];

const safeChecklist = [
  'Verify the lender is registered with the relevant financial regulator.',
  'Never share OTPs, ATM PINs, or banking passwords with anyone.',
  'Check the total repayment amount, interest rate, and tenure before accepting.',
  'Download financial apps only from official app stores and review developer details.',
];

export default function AwarenessPage({ onNavigate }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-600/20">
            Awareness Module
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Introduction to Fake Loan Awareness
          </h1>
          <p className="mt-1 text-sm text-ink-600 max-w-2xl">
            Learn how fraudulent loan apps and scammers operate, how to spot early warning signs, and how to protect your finances.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => onNavigate('dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Red Flags */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          Common Red Flags to Watch Out For
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {redFlags.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle className="text-base">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Safe Borrowing Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Safe Borrowing Checklist</CardTitle>
          <CardDescription>
            Follow these steps before sharing personal details or accepting any loan offer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {safeChecklist.map((tip) => (
              <li key={tip} className="flex items-start gap-3 text-sm text-ink-700">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                  ✓
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components';

const borrowingSteps = [
  {
    step: '01',
    title: 'Assess Your Need & Budget',
    description:
      'Borrow only what you genuinely need and ensure your monthly EMI fits comfortably within your monthly income.',
    tip: 'Keep total EMIs under 35–40% of your take-home pay.',
  },
  {
    step: '02',
    title: 'Verify Lender Registration',
    description:
      'Confirm the lender or digital lending app is partnered with a registered bank or NBFC listed on official regulator directories.',
    tip: 'Avoid apps distributed via direct APK links or unverified social media ads.',
  },
  {
    step: '03',
    title: 'Compare Total Cost (APR & Fees)',
    description:
      'Look beyond the headline interest rate—compare processing fees, late payment penalties, and total repayment amount.',
    tip: 'Legitimate lenders never ask for upfront fees before loan disbursal.',
  },
  {
    step: '04',
    title: 'Read the Sanction Letter & Terms',
    description:
      'Review the Key Fact Statement (KFS) and sanction letter carefully for tenure, prepayment rules, and grievance officer details.',
    tip: 'Save a copy of all signed loan documents for your records.',
  },
  {
    step: '05',
    title: 'Protect Your Data & Repay on Time',
    description:
      'Grant only minimal app permissions, never share OTPs or PINs, and set up reminders or auto-debit for timely repayments.',
    tip: 'On-time payments protect your credit score and future borrowing power.',
  },
];

const loanCharges = [
  {
    title: 'Interest Rates (Flat vs. Reducing Balance)',
    badge: 'Rate',
    description:
      'A flat rate charges interest on the full original principal throughout the tenure, while a reducing-balance rate charges interest only on the remaining principal. Always compare the Annual Percentage Rate (APR).',
  },
  {
    title: 'Processing & Documentation Fees',
    badge: 'Upfront Fee',
    description:
      'Regulated lenders typically charge 1%–3% of the loan amount as a processing fee, deducted from the disbursal amount—never paid separately before approval.',
  },
  {
    title: 'Prepayment & Foreclosure Charges',
    badge: 'Hidden Charge',
    description:
      'Some lenders charge 2%–5% if you close your loan early. Check whether part-prepayments or full foreclosure carry extra fees.',
  },
  {
    title: 'Late Payment & Bounce Penalties',
    badge: 'Penalty',
    description:
      'Missing an EMI can trigger both a flat bounce charge and high penal interest (often 2%–3% per month) on the overdue amount.',
  },
];

const rbiGuidelines = [
  {
    title: 'Direct Bank-to-Borrower Disbursal',
    description:
      'Loan disbursals and repayments must flow directly between the borrower’s bank account and the regulated bank/NBFC—no third-party pass-through accounts.',
  },
  {
    title: 'Mandatory Key Fact Statement (KFS)',
    description:
      'Lenders must provide a standardized KFS showing the all-in APR, total repayment amount, recovery mechanism, and grievance redressal officer before you sign.',
  },
  {
    title: 'Cooling-Off / Look-Up Period',
    description:
      'Borrowers get a cooling-off period to exit a digital loan by repaying the principal and proportionate APR without any prepayment penalty.',
  },
  {
    title: 'Strict Data Privacy & Minimal Permissions',
    description:
      'Digital lending apps are barred from accessing phone contacts, call logs, or media files, and must collect data only with explicit user consent.',
  },
];

export default function BorrowingGuidePage({ onNavigate }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-600/20">
            Step-by-Step Guide
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Safe Borrowing Guide
          </h1>
          <p className="mt-1 text-sm text-ink-600 max-w-2xl">
            Follow these five practical steps to borrow safely, avoid predatory apps, and stay in control of your finances.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => onNavigate('awareness')}>
            Awareness Module
          </Button>
          <Button size="sm" onClick={() => onNavigate('dashboard')}>
            Dashboard
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {borrowingSteps.map((item) => (
          <Card key={item.step}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white text-xs font-bold">
                  {item.step}
                </span>
                <CardTitle className="text-base sm:text-lg">{item.title}</CardTitle>
              </div>
              <CardDescription className="mt-2">{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs font-medium text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">
                Tip: {item.tip}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Loan Charges Guide */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          Understanding Interest Rates, Fees &amp; Hidden Charges
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loanCharges.map((charge) => (
            <Card key={charge.title}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{charge.title}</CardTitle>
                  <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                    {charge.badge}
                  </span>
                </div>
                <CardDescription className="mt-2">
                  {charge.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* RBI Digital Lending Guidelines */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          Verified RBI Digital Lending Guidelines
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rbiGuidelines.map((rule) => (
            <Card key={rule.title}>
              <CardHeader>
                <CardTitle className="text-base">{rule.title}</CardTitle>
                <CardDescription className="mt-2">
                  {rule.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

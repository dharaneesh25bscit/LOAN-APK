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

const scamWarningSigns = [
  {
    sign: 'Distributed via APK Links Instead of Official Stores',
    severity: 'High Risk',
    detail:
      'Fake loan apps often circulate as direct APK downloads on WhatsApp, Telegram, or SMS to bypass app store security checks.',
    action: 'Only install financial apps from Google Play Store or Apple App Store.',
  },
  {
    sign: 'No Verifiable NBFC or Bank Partner',
    severity: 'High Risk',
    detail:
      'Legitimate digital lenders disclose their registered NBFC/bank partner and grievance officer details clearly.',
    action: 'Cross-check the lender name on the official regulator directory.',
  },
  {
    sign: 'Unrealistic Offers & Zero Documentation',
    severity: 'Medium Risk',
    detail:
      'Claims of instant disbursal with zero KYC, no income check, or suspiciously low interest rates are used to lure victims.',
    action: 'Be skeptical of offers that sound too good to be true.',
  },
  {
    sign: 'Harassment & Contact-List Threats',
    severity: 'High Risk',
    detail:
      'Scam apps demand contact and gallery permissions and threaten to message your family or colleagues even before due dates.',
    action: 'Revoke unnecessary permissions and report abusive apps immediately.',
  },
];

const loanComparison = [
  {
    aspect: 'Upfront Fees',
    genuine: 'Deducted from disbursal or clearly listed in the official sanction letter.',
    fake: 'Demands advance payment via UPI, gift cards, or personal accounts before approval.',
  },
  {
    aspect: 'Interest & Terms',
    genuine: 'Transparent APR, tenure, and repayment schedule shown upfront.',
    fake: 'Hidden charges, vague terms, or unrealistically low rates that spike later.',
  },
  {
    aspect: 'App Distribution',
    genuine: 'Available on official app stores with verified developer and NBFC/bank details.',
    fake: 'Shared as direct APK links over WhatsApp, SMS, or Telegram.',
  },
  {
    aspect: 'KYC & Credit Check',
    genuine: 'Follows standard KYC and checks credit history before approval.',
    fake: 'Promises "100% guaranteed instant approval" with zero verification.',
  },
  {
    aspect: 'Device Permissions',
    genuine: 'Requests only minimal permissions needed for verification.',
    fake: 'Demands access to contacts, photos, and call logs for harassment.',
  },
];

const borrowerRights = [
  {
    title: 'Right to Transparent Disclosure',
    description:
      'Lenders must clearly disclose the interest rate (APR), processing fees, penalties, and full repayment schedule before you accept a loan.',
  },
  {
    title: 'Protection Against Harassment',
    description:
      'Recovery agents cannot use threats, abusive language, or contact your family, friends, or colleagues.',
  },
  {
    title: 'Data Privacy & Consent',
    description:
      'Your personal and financial data can only be collected with explicit consent and must not be sold or misused.',
  },
  {
    title: 'Right to Grievance Redressal',
    description:
      'Every regulated lender must provide a dedicated grievance officer and escalate unresolved complaints to the financial ombudsman.',
  },
];

const scamExamples = [
  {
    title: 'Example 1: The Upfront Processing Fee Trap',
    scenario:
      'Riya receives an SMS offering a ₹2,00,000 personal loan at 4% interest with no credit check. After she submits her ID, the caller asks for ₹3,500 via UPI as a "refundable processing fee" before disbursal—then disappears.',
    takeaway: 'Never pay upfront fees to receive a loan.',
  },
  {
    title: 'Example 2: The WhatsApp APK Instant Loan',
    scenario:
      'Arjun clicks a WhatsApp link to download "QuickCash.apk" outside the official app store. The app requests access to his contacts and photos, deposits ₹2,500 instead of ₹10,000, and threatens to message his contacts if he does not repay ₹12,000 in 5 days.',
    takeaway: 'Avoid sideloaded APK files and apps requesting contact/gallery access.',
  },
  {
    title: 'Example 3: The Fake KYC & OTP Call',
    scenario:
      'Meera gets a call from someone claiming to be from a known bank offering a pre-approved top-up loan. They ask her to share an OTP to "verify her KYC," which is actually used to authorize a fraudulent transfer.',
    takeaway: 'Legitimate lenders never ask for your OTP, PIN, or password.',
  },
];

const reportingSteps = [
  {
    step: '01',
    title: 'Preserve All Evidence',
    description:
      'Take screenshots of the app, SMS/WhatsApp links, caller numbers, UPI transaction IDs, and any harassing messages.',
  },
  {
    step: '02',
    title: 'Report on Cyber Crime Portal',
    description:
      'File a complaint immediately at cybercrime.gov.in or call the national cybercrime helpline (1930) if money was lost or extortion occurred.',
  },
  {
    step: '03',
    title: 'Report to RBI Sachet',
    description:
      'Submit details of unauthorized digital lending apps on sachet.rbi.org.in so regulators can investigate and take action.',
  },
  {
    step: '04',
    title: 'Flag on Official App Stores',
    description:
      'Report the app listing on Google Play Store or Apple App Store and block/uninstall the app after revoking its permissions.',
  },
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

      {/* Scam Identification */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          Scam Identification: Warning Signs of Fake Loan Applications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scamWarningSigns.map((item) => (
            <Card key={item.sign}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{item.sign}</CardTitle>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      item.severity === 'High Risk'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {item.severity}
                  </span>
                </div>
                <CardDescription>{item.detail}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs font-medium text-brand-700 bg-brand-50 rounded-lg px-3 py-2">
                  What to do: {item.action}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Genuine vs Fake Loan Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Genuine vs. Fake Loan Offers</CardTitle>
          <CardDescription>
            Compare how legitimate lenders operate versus fraudulent loan offers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-surface-200 text-xs uppercase tracking-wider text-ink-500">
                  <th className="py-3 pr-4 font-semibold">Criteria</th>
                  <th className="py-3 px-4 font-semibold text-emerald-700">
                    Genuine Loan Offer
                  </th>
                  <th className="py-3 pl-4 font-semibold text-rose-700">
                    Fake Loan Offer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {loanComparison.map((row) => (
                  <tr key={row.aspect} className="align-top">
                    <td className="py-3.5 pr-4 font-semibold text-ink-900 whitespace-nowrap">
                      {row.aspect}
                    </td>
                    <td className="py-3.5 px-4 text-ink-600">{row.genuine}</td>
                    <td className="py-3.5 pl-4 text-ink-600">{row.fake}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Borrower Rights & Protections */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          Borrower Rights &amp; Protections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {borrowerRights.map((right) => (
            <Card key={right.title}>
              <CardHeader>
                <CardTitle className="text-base">{right.title}</CardTitle>
                <CardDescription>{right.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Fictional Scam Examples */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          Fictional Fake Loan Scam Examples
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scamExamples.map((example) => (
            <Card key={example.title}>
              <CardHeader>
                <CardTitle className="text-base">{example.title}</CardTitle>
                <CardDescription>{example.scenario}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs font-medium text-rose-700 bg-rose-50 rounded-lg px-3 py-2">
                  Key Takeaway: {example.takeaway}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* How to Report Fake Loan Applications */}
      <div>
        <h2 className="text-lg font-semibold text-ink-900 mb-4">
          How to Report Fake Loan Applications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportingSteps.map((item) => (
            <Card key={item.step}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white text-xs font-bold">
                    {item.step}
                  </span>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </div>
                <CardDescription className="mt-2">
                  {item.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

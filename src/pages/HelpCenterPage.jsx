import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components';

const supportChannels = [
  {
    name: 'National Cyber Crime Helpline',
    contact: '1930',
    badge: '24/7 Helpline',
    description:
      'Call immediately if you have lost money to a fake loan app, UPI fraud, or unauthorized transaction.',
  },
  {
    name: 'National Cyber Crime Reporting Portal',
    contact: 'cybercrime.gov.in',
    badge: 'Online Portal',
    description:
      'File a formal cybercrime complaint with screenshots, transaction IDs, and caller details.',
  },
  {
    name: 'RBI Sachet Portal',
    contact: 'sachet.rbi.org.in',
    badge: 'Regulator',
    description:
      'Report unauthorized digital lending apps and illegal deposit-taking entities to the Reserve Bank of India.',
  },
  {
    name: 'RBI Integrated Ombudsman',
    contact: 'cms.rbi.org.in',
    badge: 'Grievance',
    description:
      'Escalate unresolved complaints against regulated banks or NBFCs after 30 days.',
  },
];

const immediateActions = [
  'Contact your bank or UPI provider immediately to block compromised accounts or cards.',
  'Revoke contacts, storage, and location permissions before uninstalling any suspicious loan app.',
  'Do not pay extortion demands—save all threatening messages and call recordings as evidence.',
  'Inform close contacts if scammers threaten to message your contact list.',
];

export default function HelpCenterPage({ onNavigate }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-600/20">
            Help Center
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Cybercrime Reporting &amp; Support
          </h1>
          <p className="mt-1 text-sm text-ink-600 max-w-2xl">
            Official helplines, regulator portals, and immediate steps to take if you encounter a fake loan app or financial fraud.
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {supportChannels.map((channel) => (
          <Card key={channel.name}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">{channel.name}</CardTitle>
                <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                  {channel.badge}
                </span>
              </div>
              <CardDescription className="mt-2">
                {channel.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-bold text-ink-900 bg-surface-100 rounded-lg px-3 py-2 inline-block">
                {channel.contact}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Immediate Actions If Targeted</CardTitle>
          <CardDescription>
            Take these steps right away to limit financial loss and protect your privacy.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {immediateActions.map((action) => (
              <li key={action} className="flex items-start gap-3 text-sm text-ink-700">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                  !
                </span>
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

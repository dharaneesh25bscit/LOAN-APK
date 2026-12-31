import { useState } from 'react';

const CURRENT_YEAR = new Date().getFullYear();

const features = [
  {
    title: 'Smart EMI Calculator',
    description:
      'Instant monthly installment estimates with clear principal and interest breakdowns.',
    icon: '📊',
  },
  {
    title: 'Transparent Terms',
    description:
      'No hidden fees or confusing jargon—see your total cost of borrowing upfront.',
    icon: '🔍',
  },
  {
    title: 'Fast Eligibility Check',
    description:
      'Check your borrowing power in seconds without impacting your credit score.',
    icon: '⚡',
  },
];

const steps = [
  {
    step: '01',
    title: 'Enter Loan Details',
    description: 'Choose your desired loan amount, interest rate, and tenure.',
  },
  {
    step: '02',
    title: 'Compare Options',
    description: 'Review monthly payments and total interest side by side.',
  },
  {
    step: '03',
    title: 'Decide with Confidence',
    description: 'Pick the plan that fits your budget and financial goals.',
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-lg">
              LW
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Loan Wise
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">
              How It Works
            </a>
            <a
              href="#get-started"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 transition-colors"
            >
              Get Started
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-sm font-medium">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-700 hover:text-indigo-600"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-700 hover:text-indigo-600"
            >
              How It Works
            </a>
            <a
              href="#get-started"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg bg-indigo-600 px-4 py-2 text-center text-white hover:bg-indigo-700"
            >
              Get Started
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                Smart Borrowing Made Simple
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Plan Your Loan with{' '}
                <span className="text-indigo-600">Clarity &amp; Confidence</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl">
                Loan Wise helps you calculate EMIs, compare repayment schedules, and understand
                every rupee before you commit.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#get-started"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
                >
                  Calculate Your Loan
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 transition-colors"
                >
                  Explore Features
                </a>
              </div>
            </div>

            {/* Preview Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Sample Estimate
                  </p>
                  <p className="text-lg font-bold text-slate-900 mt-0.5">Personal Loan</p>
                </div>
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  8.5% p.a.
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Loan Amount</span>
                  <span className="font-semibold text-slate-900">₹5,00,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tenure</span>
                  <span className="font-semibold text-slate-900">36 Months</span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-baseline justify-between">
                  <span className="text-sm font-medium text-slate-600">Estimated EMI</span>
                  <span className="text-2xl font-extrabold text-indigo-600">₹15,784/mo</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white border-y border-slate-200 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Why Choose Loan Wise?
              </h2>
              <p className="mt-3 text-slate-600">
                Built to give borrowers complete visibility into rates, payments, and eligibility.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl">{feature.icon}</div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              How It Works
            </h2>
            <p className="mt-3 text-slate-600">
              Three simple steps to plan your next loan.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item) => (
              <div key={item.step} className="bg-white rounded-2xl border border-slate-200 p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                  Step {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section id="get-started" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="rounded-3xl bg-indigo-600 px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to make smarter loan decisions?
            </h2>
            <p className="mt-3 text-indigo-100 max-w-xl mx-auto text-sm sm:text-base">
              Start exploring your repayment options with Loan Wise today.
            </p>
            <a
              href="#"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
              Get Started Now
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white text-xs font-bold">
              LW
            </span>
            Loan Wise
          </div>
          <p>© {CURRENT_YEAR} Loan Wise. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

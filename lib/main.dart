import 'package:flutter/material.dart';

void main() {
  runApp(const LoanWiseApp());
}

class LoanWiseApp extends StatelessWidget {
  const LoanWiseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Loan Wise',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF4F46E5),
          brightness: Brightness.light,
        ),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
      ),
      home: const MainShell(),
    );
  }
}

class MainShell extends StatefulWidget {
  const MainShell({super.key});

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _selectedIndex = 0;
  final Set<String> _completedModules = {'emi-basics'};

  void _toggleModule(String id) {
    setState(() {
      if (_completedModules.contains(id)) {
        _completedModules.remove(id);
      } else {
        _completedModules.add(id);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final pages = [
      HomeScreen(onNavigate: (idx) => setState(() => _selectedIndex = idx)),
      DashboardScreen(
        completedModules: _completedModules,
        onToggleModule: _toggleModule,
      ),
      const AwarenessScreen(),
      const GuideScreen(),
      const QuizScreen(),
      const HelpCenterScreen(),
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Row(
          children: [
            CircleAvatar(
              radius: 16,
              backgroundColor: Color(0xFF4F46E5),
              child: Text(
                'LW',
                style: TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.bold,
                  fontSize: 12,
                ),
              ),
            ),
            SizedBox(width: 10),
            Text(
              'Loan Wise',
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
          ],
        ),
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.white,
      ),
      body: pages[_selectedIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        onDestinationSelected: (idx) => setState(() => _selectedIndex = idx),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.home_outlined), label: 'Home'),
          NavigationDestination(icon: Icon(Icons.dashboard_outlined), label: 'Dashboard'),
          NavigationDestination(icon: Icon(Icons.shield_outlined), label: 'Awareness'),
          NavigationDestination(icon: Icon(Icons.menu_book_outlined), label: 'Guide'),
          NavigationDestination(icon: Icon(Icons.quiz_outlined), label: 'Quiz'),
          NavigationDestination(icon: Icon(Icons.support_agent_outlined), label: 'Help'),
        ],
      ),
    );
  }
}

class HomeScreen extends StatelessWidget {
  final ValueChanged<int> onNavigate;
  const HomeScreen({super.key, required this.onNavigate});

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          elevation: 0,
          color: const Color(0xFF4F46E5),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Plan Your Loan with Clarity & Confidence',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 22,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 8),
                const Text(
                  'Learn to spot fake loan apps, understand APR & hidden charges, and borrow safely.',
                  style: TextStyle(color: Color(0xFFE0E7FF), fontSize: 14),
                ),
                const SizedBox(height: 16),
                FilledButton(
                  style: FilledButton.styleFrom(
                    backgroundColor: Colors.white,
                    foregroundColor: const Color(0xFF4F46E5),
                  ),
                  onPressed: () => onNavigate(1),
                  child: const Text('Open Learning Dashboard'),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Card(
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: const BorderSide(color: Color(0xFFE2E8F0)),
          ),
          child: const Padding(
            padding: EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Sample Loan Estimate',
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                ),
                SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [Text('Loan Amount'), Text('₹5,00,000')],
                ),
                SizedBox(height: 6),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [Text('Tenure'), Text('36 Months')],
                ),
                Divider(height: 24),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text('Estimated EMI', style: TextStyle(fontWeight: FontWeight.w600)),
                    Text(
                      '₹15,784/mo',
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 18,
                        color: Color(0xFF4F46E5),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class DashboardScreen extends StatelessWidget {
  final Set<String> completedModules;
  final ValueChanged<String> onToggleModule;

  const DashboardScreen({
    super.key,
    required this.completedModules,
    required this.onToggleModule,
  });

  static const _modules = [
    ('emi-basics', 'Understanding Principal & Interest', 'Fundamentals'),
    ('tenure-impact', 'EMI Calculation & Tenure Impact', 'Planning'),
    ('credit-score', 'Credit Score & Loan Eligibility', 'Eligibility'),
    ('rate-types', 'Fixed vs. Floating Interest Rates', 'Comparison'),
  ];

  @override
  Widget build(BuildContext context) {
    final progress = completedModules.length / _modules.length;
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: const BorderSide(color: Color(0xFFE2E8F0)),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Overall Progress: ${(progress * 100).round()}%',
                  style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 8),
                LinearProgressIndicator(value: progress),
                const SizedBox(height: 8),
                Text('${completedModules.length} of ${_modules.length} modules completed'),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        ..._modules.map((m) {
          final done = completedModules.contains(m.$1);
          return Card(
            elevation: 0,
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: const BorderSide(color: Color(0xFFE2E8F0)),
            ),
            child: ListTile(
              title: Text(m.$2, style: const TextStyle(fontWeight: FontWeight.w600)),
              subtitle: Text(m.$3),
              trailing: FilledButton.tonal(
                onPressed: () => onToggleModule(m.$1),
                child: Text(done ? 'Completed ✓' : 'Mark Done'),
              ),
            ),
          );
        }),
      ],
    );
  }
}

class AwarenessScreen extends StatelessWidget {
  const AwarenessScreen({super.key});

  static const _redFlags = [
    ('Upfront Processing Fees', 'Legitimate lenders never ask for advance UPI payments before disbursal.'),
    ('WhatsApp APK Links', 'Avoid sideloaded APK files shared on messaging apps.'),
    ('Excessive Permissions', 'Never grant contacts, gallery, or call-log access to loan apps.'),
    ('Guaranteed Instant Approval', 'Zero-KYC "100% guaranteed" offers are a major scam indicator.'),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        const Text(
          'Fake Loan Awareness & Red Flags',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 12),
        ..._redFlags.map(
          (item) => Card(
            elevation: 0,
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: const BorderSide(color: Color(0xFFE2E8F0)),
            ),
            child: ListTile(
              leading: const Icon(Icons.warning_amber_rounded, color: Color(0xFFF59E0B)),
              title: Text(item.$1, style: const TextStyle(fontWeight: FontWeight.w600)),
              subtitle: Text(item.$2),
            ),
          ),
        ),
      ],
    );
  }
}

class GuideScreen extends StatelessWidget {
  const GuideScreen({super.key});

  static const _guidelines = [
    ('1. Direct Bank-to-Borrower Disbursal', 'Loans must flow directly between your bank and the regulated bank/NBFC.'),
    ('2. Mandatory Key Fact Statement (KFS)', 'Lenders must disclose all-in APR, fees, and grievance officer details.'),
    ('3. Cooling-Off Period', 'Exit a digital loan within the look-up window without prepayment penalty.'),
    ('4. Data Privacy', 'Apps are barred from accessing phone contacts or media files.'),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        const Text(
          'Safe Borrowing & RBI Guidelines',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 12),
        ..._guidelines.map(
          (item) => Card(
            elevation: 0,
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: const BorderSide(color: Color(0xFFE2E8F0)),
            ),
            child: ListTile(
              leading: const Icon(Icons.verified_user_outlined, color: Color(0xFF10B981)),
              title: Text(item.$1, style: const TextStyle(fontWeight: FontWeight.w600)),
              subtitle: Text(item.$2),
            ),
          ),
        ),
      ],
    );
  }
}

class QuizScreen extends StatefulWidget {
  const QuizScreen({super.key});

  @override
  State<QuizScreen> createState() => _QuizScreenState();
}

class _QuizScreenState extends State<QuizScreen> {
  int _index = 0;
  int _score = 0;
  int? _selected;
  bool _finished = false;

  static const _questions = [
    (
      'A lender asks for ₹2,500 via UPI before disbursing your loan. What should you do?',
      ['Pay quickly', 'Refuse—it is a scam', 'Send half first'],
      1,
    ),
    (
      'Which is a major warning sign of a fake loan app?',
      ['Official Play Store listing', 'Direct APK link on WhatsApp', 'Disclosing APR upfront'],
      1,
    ),
    (
      'What does the RBI Key Fact Statement (KFS) show?',
      ['All-in APR and total repayment', 'Only marketing offers', 'Your social media contacts'],
      0,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    if (_finished) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                'Score: $_score / ${_questions.length}',
                style: const TextStyle(fontSize: 26, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 16),
              FilledButton(
                onPressed: () => setState(() {
                  _index = 0;
                  _score = 0;
                  _selected = null;
                  _finished = false;
                }),
                child: const Text('Retry Quiz'),
              ),
            ],
          ),
        ),
      );
    }

    final q = _questions[_index];
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Question ${_index + 1} of ${_questions.length}'),
          const SizedBox(height: 8),
          Text(q.$1, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 16),
          ...List.generate(q.$2.length, (i) {
            final isCorrect = i == q.$3;
            final isSelected = _selected == i;
            Color? tileColor;
            if (_selected != null) {
              if (isCorrect) tileColor = const Color(0xFFD1FAE5);
              else if (isSelected) tileColor = const Color(0xFFFFE4E6);
            }
            return Card(
              elevation: 0,
              color: tileColor,
              margin: const EdgeInsets.only(bottom: 10),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
                side: const BorderSide(color: Color(0xFFE2E8F0)),
              ),
              child: ListTile(
                title: Text(q.$2[i]),
                onTap: _selected == null
                    ? () {
                        setState(() {
                          _selected = i;
                          if (i == q.$3) _score++;
                        });
                      }
                    : null,
              ),
            );
          }),
          const Spacer(),
          FilledButton(
            onPressed: _selected == null
                ? null
                : () {
                    setState(() {
                      if (_index + 1 < _questions.length) {
                        _index++;
                        _selected = null;
                      } else {
                        _finished = true;
                      }
                    });
                  },
            child: Text(_index + 1 < _questions.length ? 'Next' : 'Finish'),
          ),
        ],
      ),
    );
  }
}

class HelpCenterScreen extends StatelessWidget {
  const HelpCenterScreen({super.key});

  static const _channels = [
    ('National Cyber Crime Helpline', '1930 (24/7)'),
    ('Cyber Crime Portal', 'cybercrime.gov.in'),
    ('RBI Sachet Portal', 'sachet.rbi.org.in'),
    ('RBI Integrated Ombudsman', 'cms.rbi.org.in'),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        const Text(
          'Cybercrime Reporting & Support',
          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 12),
        ..._channels.map(
          (c) => Card(
            elevation: 0,
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: const BorderSide(color: Color(0xFFE2E8F0)),
            ),
            child: ListTile(
              leading: const Icon(Icons.phone_in_talk_outlined, color: Color(0xFFE11D48)),
              title: Text(c.$1, style: const TextStyle(fontWeight: FontWeight.w600)),
              subtitle: Text(c.$2),
            ),
          ),
        ),
      ],
    );
  }
}

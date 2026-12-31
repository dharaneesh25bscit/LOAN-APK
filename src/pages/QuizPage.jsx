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

const questions = [
  {
    question:
      'A lender asks you to pay ₹2,500 via UPI as a "refundable processing fee" before disbursing your loan. What should you do?',
    options: [
      'Pay the fee quickly so the loan is approved',
      'Refuse and treat it as a fake loan scam',
      'Send half the amount to test if they are genuine',
      'Share your bank OTP so they can deduct it directly',
    ],
    correctIndex: 1,
    explanation:
      'Legitimate lenders never ask for upfront fees via UPI or gift cards before loan disbursal.',
  },
  {
    question:
      'Which of these is a major warning sign of a fake loan application?',
    options: [
      'Listing a registered NBFC or bank partner',
      'Requiring standard KYC verification',
      'Distributing the app as a direct APK link on WhatsApp',
      'Showing the Annual Percentage Rate (APR) upfront',
    ],
    correctIndex: 2,
    explanation:
      'Scam apps often circulate as sideloaded APK files on WhatsApp or SMS to bypass official app store security checks.',
  },
  {
    question:
      'Why should you compare the Annual Percentage Rate (APR) instead of only the headline interest rate?',
    options: [
      'APR includes both interest and standard fees, showing the true yearly cost',
      'APR only applies to home loans',
      'Headline rates are always lower than APR because they exclude principal',
      'APR is optional and never disclosed by banks',
    ],
    correctIndex: 0,
    explanation:
      'APR reflects the true annual cost of borrowing by factoring in interest and applicable fees.',
  },
  {
    question:
      'If a loan app demands access to your phone contacts and photo gallery, what risk does this pose?',
    options: [
      'It speeds up your credit score calculation',
      'It is required by law for all personal loans',
      'Scammers may use your contacts and photos for harassment and extortion',
      'It lowers your monthly EMI automatically',
    ],
    correctIndex: 2,
    explanation:
      'Predatory apps misuse contact and gallery permissions to harass borrowers and their families.',
  },
  {
    question:
      'What right protects you if a lender refuses to resolve a complaint about hidden charges?',
    options: [
      'Right to Grievance Redressal and escalation to the financial ombudsman',
      'No rights apply once you click "Accept"',
      'You must pay the hidden charges first before asking questions',
      'Only corporate borrowers have grievance rights',
    ],
    correctIndex: 0,
    explanation:
      'Regulated lenders must provide a grievance officer, and unresolved complaints can be escalated to the financial ombudsman.',
  },
];

export default function QuizPage({ onNavigate }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const percentage = Math.round((score / questions.length) * 100);

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    setAnswers((prev) => [...prev, { selectedIndex: idx, isCorrect }]);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRetake = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-600/20">
            Interactive Quiz
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Loan Awareness Quiz
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            Test your ability to spot fake loan scams and understand borrower rights.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onNavigate('dashboard')}>
          Dashboard
        </Button>
      </div>

      {finished ? (
        <div className="space-y-6">
          <Card>
            <CardHeader className="text-center">
              <CardDescription>Quiz Results</CardDescription>
              <CardTitle className="text-3xl text-brand-600 mt-1">
                {score} / {questions.length} ({percentage}%)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                  percentage >= 80
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {percentage >= 80 ? 'Passed — Strong Awareness' : 'Needs Review'}
              </span>
              <p className="text-sm text-ink-600">
                {score >= 4
                  ? 'Great job! You have a strong grasp of safe borrowing and scam identification.'
                  : 'Good effort! Review the explanations below and try again.'}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <Button onClick={handleRetake}>Retry Quiz</Button>
                <Button variant="outline" onClick={() => onNavigate('awareness')}>
                  Review Awareness
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-ink-900">
              Answer Review &amp; Explanations
            </h2>
            {questions.map((q, idx) => {
              const userAnswer = answers[idx];
              const isCorrect = userAnswer?.isCorrect;
              return (
                <Card key={q.question}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-ink-500">
                        Question {idx + 1}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isCorrect
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    <CardTitle className="text-base mt-1">{q.question}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-xs">
                    {!isCorrect && userAnswer && (
                      <p className="text-rose-700">
                        Your answer: {q.options[userAnswer.selectedIndex]}
                      </p>
                    )}
                    <p className="text-emerald-700 font-medium">
                      Correct answer: {q.options[q.correctIndex]}
                    </p>
                    <p className="text-ink-600 bg-surface-50 rounded-lg px-3 py-2">
                      {q.explanation}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between text-xs font-medium text-ink-500">
              <span>
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span>Score: {score}</span>
            </div>
            <CardTitle className="mt-2 text-lg leading-snug">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isCorrect = idx === currentQuestion.correctIndex;
              const isSelected = idx === selectedOption;

              let optionStyle =
                'border-surface-200 bg-white hover:bg-surface-50 text-ink-900';
              if (isAnswered) {
                if (isCorrect) {
                  optionStyle =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium';
                } else if (isSelected) {
                  optionStyle =
                    'border-rose-500 bg-rose-50 text-rose-900';
                } else {
                  optionStyle = 'border-surface-200 bg-surface-50 text-ink-500';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors cursor-pointer disabled:cursor-default ${optionStyle}`}
                >
                  {option}
                </button>
              );
            })}

            {isAnswered && (
              <div className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-xs text-brand-800">
                {currentQuestion.explanation}
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-end">
            <Button onClick={handleNext} disabled={!isAnswered}>
              {currentIndex + 1 < questions.length ? 'Next Question' : 'See Results'}
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}

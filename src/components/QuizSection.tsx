import { useState } from 'react';
import { Award, Check } from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  ServiceInterest,
  getQuizRecommendation,
} from '../data/portfolioData';

interface QuizSectionProps {
  onApplyRecommendation: (
    service: ServiceInterest,
    packageTitle: string,
  ) => void;
}

export function QuizSection({ onApplyRecommendation }: QuizSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<{ q1: string; q2: string; q3: string }>({
    q1: '',
    q2: '',
    q3: '',
  });
  const [validationError, setValidationError] = useState('');

  const currentQuestion =
    step <= 3 ? QUIZ_QUESTIONS[step - 1] : QUIZ_QUESTIONS[0];

  const progressWidth =
    step === 1 ? '25%' : step === 2 ? '50%' : step === 3 ? '75%' : '100%';

  const handleSelectOption = (questionId: 'q1' | 'q2' | 'q3', value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setValidationError('');
  };

  const handleNext = () => {
    const currentValue = answers[currentQuestion.id];
    if (!currentValue) {
      setValidationError('Please select an option to continue.');
      return;
    }
    setValidationError('');
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else if (step === 3) setStep(4);
  };

  const handleBack = () => {
    setValidationError('');
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
  };

  const handleReset = () => {
    setAnswers({ q1: '', q2: '', q3: '' });
    setValidationError('');
    setStep(1);
  };

  const recommendation = getQuizRecommendation(answers);

  return (
    <section
      id="quiz"
      className="py-20 bg-surface/65 backdrop-blur-sm border-y border-outline-variant/60"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center space-y-4 mb-12">
          <span className="inline-block font-mono text-xs font-medium text-primary-ink uppercase tracking-widest">
            Interactive Assessment
          </span>
          <h2 className="font-display text-2xl sm:text-[32px] leading-tight font-semibold text-secondary tracking-tight text-balance">
            Find Your Ideal Support Package
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Answer 3 quick questions to discover which CrissAssist service tier
            fits your current operational needs.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="bg-surface/95 border border-outline-variant/80 rounded-3xl p-6 sm:p-8 shadow-[0_12px_36px_rgba(38,57,75,0.06)]">
          {/* Progress Bar */}
          <div
            aria-label="Quiz progress"
            role="progressbar"
            aria-valuenow={step === 4 ? 100 : step * 25}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full bg-primary-container-soft h-2 rounded-full mb-8 overflow-hidden"
          >
            <div
              className="bg-primary h-full transition-all duration-300 ease-out rounded-full"
              style={{ width: progressWidth }}
            />
          </div>

          {step <= 3 ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-primary-ink font-bold tracking-wider uppercase tabular-nums">
                  Question {currentQuestion.stepNumber} of 3
                </span>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  Step {currentQuestion.stepNumber}
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold text-secondary">
                {currentQuestion.prompt}
              </h3>

              <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.prompt}>
                {currentQuestion.options.map((option) => {
                  const isChecked = answers[currentQuestion.id] === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-primary-container-soft border-primary'
                          : 'bg-surface border-outline-variant hover:border-primary/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name={currentQuestion.id}
                        value={option.value}
                        checked={isChecked}
                        onChange={() =>
                          handleSelectOption(currentQuestion.id, option.value)
                        }
                        className="mt-1 accent-primary w-4 h-4 shrink-0 cursor-pointer"
                      />
                      <span className="space-y-0.5">
                        <span className="block text-sm sm:text-base text-secondary font-medium">
                          {option.label}
                        </span>
                        <span className="block text-xs text-on-surface-variant">
                          {option.detail}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>

              {validationError && (
                <p
                  role="alert"
                  className="text-sm font-medium text-error"
                >
                  {validationError}
                </p>
              )}

              <div
                className={`flex pt-4 ${
                  step > 1 ? 'justify-between' : 'justify-end'
                }`}
              >
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-2.5 rounded-full border border-outline-variant text-secondary font-medium text-sm hover:bg-primary-container-soft transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-[#5a84a8] text-on-primary font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {step === 3 ? 'See Result' : 'Next Step'}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 text-center py-2">
              <div className="w-16 h-16 rounded-2xl bg-primary-container text-secondary flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs text-primary-ink font-bold tracking-wider uppercase">
                  Recommended Match
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-secondary">
                  {recommendation.title}
                </h3>
                <p className="text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
                  {recommendation.description}
                </p>
              </div>

              <div className="max-w-lg mx-auto bg-surface border border-outline-variant rounded-xl p-5 text-left space-y-2.5">
                <div className="font-mono text-[11px] text-primary-ink font-semibold uppercase tracking-wider">
                  Included Focus Areas
                </div>
                <ul className="space-y-2">
                  {recommendation.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-secondary"
                    >
                      <Check
                        className="w-4 h-4 text-primary-ink shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <a
                  href="#contact"
                  onClick={() =>
                    onApplyRecommendation(
                      recommendation.suggestedService,
                      recommendation.title,
                    )
                  }
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-[#5a84a8] text-on-primary font-semibold text-sm hover:opacity-95 transition-opacity shadow-md whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Book Consultation with this Package
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 rounded-full border border-outline-variant text-secondary font-medium text-sm hover:bg-primary-container-soft transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Retake Quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

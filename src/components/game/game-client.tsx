'use client';

import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/button';
import { LEVELS, QUESTIONS_BY_LEVEL, PASSING_SCORE, type Question } from '@/lib/game-data';
import {
  CheckCircle2,
  XCircle,
  Lock,
  ArrowRight,
  Loader2,
  Trophy,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type Screen = 'loading' | 'select' | 'playing' | 'level-done';

type Progress = {
  unlockedLevel: number;
  completedLevels: number[];
};

type Result = {
  correct: boolean;
  correctIndex: number;
  explanation: string;
};

export function GameClient() {
  const [screen, setScreen] = useState<Screen>('loading');
  const [progress, setProgress] = useState<Progress>({
    unlockedLevel: 1,
    completedLevels: [],
  });

  const [level, setLevel] = useState(1);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [results, setResults] = useState<Record<string, Result>>({});
  const [correctCount, setCorrectCount] = useState(0);
  const [passed, setPassed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadProgress = useCallback(async () => {
    try {
      const response = await fetch('/api/game/progress', {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? 'Please sign in to play the Security Game.'
            : data.error || 'Could not load your progress.'
        );
      }

      setProgress(data);
      setScreen('select');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setScreen('select');
    }
  }, []);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  const questions: Question[] = QUESTIONS_BY_LEVEL(level);
  const currentQuestion = questions[qIndex];

  function startLevel(selectedLevel: number) {
    if (selectedLevel > progress.unlockedLevel) return;

    setLevel(selectedLevel);
    setQIndex(0);
    setSelected({});
    setResults({});
    setCorrectCount(0);
    setPassed(false);
    setError('');
    setScreen('playing');
  }

  function chooseAnswer(index: number) {
    if (!currentQuestion || submitting) return;

    setSelected(previous => ({
      ...previous,
      [currentQuestion.id]: index,
    }));
  }

  function nextQuestion() {
    if (!currentQuestion || selected[currentQuestion.id] === undefined) return;

    if (qIndex < questions.length - 1) {
      setQIndex(index => index + 1);
    }
  }

  async function submitLevel() {
    if (Object.keys(selected).length !== questions.length) {
      setError('Please answer every question before submitting.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/game/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          level,
          answers: selected,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Could not submit your answers.');
      }

      setResults(data.results);
      setCorrectCount(data.correctCount);
      setPassed(data.passed);
      setProgress(data.progress);
      setScreen('level-done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  }

  if (screen === 'loading') {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="animate-spin text-green-primary" size={32} />
      </div>
    );
  }

  if (error && screen === 'select' && progress.unlockedLevel === 1 && progress.completedLevels.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-bg-card p-8 text-center">
        <h2 className="text-xl font-semibold">Sign in required</h2>
        <p className="mt-3 text-sm text-fg-secondary">{error}</p>
        <p className="mt-2 text-sm text-fg-muted">
          Sign in to your CYSECX account, then refresh this page.
        </p>
        <Button href="/login" className="mt-5">
          Sign In
        </Button>
      </div>
    );
  }

  if (screen === 'select') {
    return (
      <div>
        <div className="mb-8 rounded-xl border border-border bg-bg-card p-5 text-center">
          <p className="text-xs font-mono text-fg-muted">YOUR CURRENT LEVEL</p>
          <p className="mt-2 font-display text-3xl font-bold text-green-primary">
            LEVEL {progress.unlockedLevel}
          </p>
          <p className="mt-1 text-sm text-fg-secondary">
            {LEVELS[progress.unlockedLevel - 1].name}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVELS.map(item => {
            const unlocked = item.level <= progress.unlockedLevel;
            const completed = progress.completedLevels.includes(item.level);

            return (
              <button
                key={item.level}
                disabled={!unlocked}
                onClick={() => startLevel(item.level)}
                className={cn(
                  'rounded-lg border bg-bg-card p-5 text-left transition',
                  unlocked
                    ? 'border-border hover:border-green-primary'
                    : 'cursor-not-allowed border-border opacity-50'
                )}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs text-fg-muted">
                    LEVEL {item.level} — {item.difficulty}
                  </p>
                  {completed ? (
                    <CheckCircle2 className="text-green-primary" size={18} />
                  ) : !unlocked ? (
                    <Lock className="text-fg-muted" size={18} />
                  ) : (
                    <ArrowRight className="text-green-primary" size={18} />
                  )}
                </div>

                <h3 className="mt-3 font-semibold">{item.name}</h3>

                <p className="mt-3 text-xs text-fg-muted">
                  {completed
                    ? 'Completed — available to replay'
                    : unlocked
                      ? 'Available to play'
                      : 'Complete the previous level to unlock'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (screen === 'playing' && currentQuestion) {
    const selectedAnswer = selected[currentQuestion.id];
    const isLast = qIndex === questions.length - 1;

    return (
      <div className="rounded-xl border border-border bg-bg-card p-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-fg-muted">
            Level {level} — {LEVELS[level - 1].name}
          </span>
          <span className="font-mono text-green-primary">
            {Object.keys(selected).length}/10 answered
          </span>
        </div>

        <div className="mt-4 h-1.5 w-full rounded-full bg-bg-secondary">
          <div
            className="h-1.5 rounded-full bg-green-primary transition-all"
            style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <p className="mt-3 text-xs text-fg-muted">
          Question {qIndex + 1} of {questions.length}
        </p>

        <p className="mt-1 text-xs text-green-primary">
          {currentQuestion.category}
        </p>

        <h3 className="mt-4 text-lg font-semibold leading-snug">
          {currentQuestion.question}
        </h3>

        <div className="mt-5 space-y-2">
          {currentQuestion.options.map((option, index) => {
            const active = selectedAnswer === index;

            return (
              <button
                key={index}
                onClick={() => chooseAnswer(index)}
                className={cn(
                  'w-full rounded-lg border px-4 py-3 text-left text-sm transition',
                  active
                    ? 'border-green-primary bg-green-subtle/30'
                    : 'border-border hover:border-green-primary'
                )}
              >
                <span className="mr-3 font-mono text-xs text-fg-muted">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-400">{error}</p>
        )}

        <div className="mt-6 flex justify-end">
          {isLast ? (
            <Button
              onClick={submitLevel}
              disabled={selectedAnswer === undefined || Object.keys(selected).length !== 10 || submitting}
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Submitting...
                </>
              ) : 'Submit Level'}
            </Button>
          ) : (
            <Button
              onClick={nextQuestion}
              disabled={selectedAnswer === undefined}
            >
              Next Question <ArrowRight size={16} />
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (screen === 'level-done') {
    return (
      <div className="rounded-xl border border-border bg-bg-card p-8">
        <div className="text-center">
          {passed ? (
            <CheckCircle2 className="mx-auto text-green-primary" size={48} />
          ) : (
            <XCircle className="mx-auto text-red-400" size={48} />
          )}

          <h2 className="mt-4 font-display text-2xl font-bold">
            {passed ? 'Level Completed!' : 'Level Not Completed'}
          </h2>

          <p className="mt-3 text-fg-light">
            You answered{' '}
            <span className="font-semibold text-green-primary">
              {correctCount}/10
            </span>{' '}
            correctly.
          </p>

          <p className="mt-2 text-sm text-fg-muted">
            {passed
              ? 'Great work! The next level is now unlocked.'
              : `You need at least ${PASSING_SCORE}/10 correct answers. Try again!`}
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {questions.map((question, index) => {
            const result = results[question.id];

            return (
              <div
                key={question.id}
                className="rounded-lg border border-border p-4"
              >
                <div className="flex items-start gap-2">
                  {result?.correct ? (
                    <CheckCircle2 className="mt-0.5 shrink-0 text-green-primary" size={18} />
                  ) : (
                    <XCircle className="mt-0.5 shrink-0 text-red-400" size={18} />
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      {index + 1}. {question.question}
                    </p>

                    <p className="mt-2 text-xs text-fg-secondary">
                      Your answer: {question.options[selected[question.id]]}
                    </p>

                    {!result?.correct && (
                      <p className="mt-1 text-xs text-green-primary">
                        Correct answer: {question.options[result?.correctIndex]}
                      </p>
                    )}

                    <p className="mt-3 text-sm text-fg-muted">
                      {result?.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {!passed ? (
            <Button onClick={() => startLevel(level)}>
              Retry Level
            </Button>
          ) : level < 5 ? (
            <Button onClick={() => startLevel(level + 1)}>
              Next Level <ArrowRight size={16} />
            </Button>
          ) : (
            <div className="text-center">
              <Trophy className="mx-auto text-green-primary" size={36} />
              <p className="mt-2 font-semibold">You completed all five levels!</p>
            </div>
          )}

          <Button variant="secondary" onClick={() => setScreen('select')}>
            Back to Levels
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
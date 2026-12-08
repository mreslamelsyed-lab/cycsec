'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/button';
import { LEVELS, QUESTIONS_BY_LEVEL, POINTS_PER_CORRECT, BADGES, type Question } from '@/lib/game-data';
import { CheckCircle2, XCircle, Trophy, RotateCcw, ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Screen = 'select' | 'playing' | 'level-done' | 'complete';
type Answers = Record<string, number>; // questionId -> chosen option index (all levels, kept together)

function levelStats(l: number, answers: Answers) {
  const qs = QUESTIONS_BY_LEVEL(l);
  const answered = qs.filter(q => answers[q.id] !== undefined);
  const correct = answered.filter(q => answers[q.id] === q.correctIndex).length;
  return { total: qs.length, answered: answered.length, correct, score: correct * POINTS_PER_CORRECT };
}

export function GameClient() {
  const [screen, setScreen] = useState<Screen>('select');
  const [level, setLevel] = useState(1);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<Answers>({});
  const [best, setBest] = useState<number | null>(null);
  const [isNewBest, setIsNewBest] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const b = localStorage.getItem('cysecx_best_score');
    if (b) setBest(Number(b));
  }, []);

  const questions: Question[] = QUESTIONS_BY_LEVEL(level);
  const q = questions[qIndex];
  const current = levelStats(level, answers);
  const runTotal = LEVELS.reduce((sum, l) => sum + levelStats(l.level, answers).score, 0);

  function startLevel(l: number) {
    const ids = new Set(QUESTIONS_BY_LEVEL(l).map(x => x.id));
    setAnswers(prev => Object.fromEntries(Object.entries(prev).filter(([id]) => !ids.has(id))));
    setLevel(l); setQIndex(0); setSelected(null); setRevealed(false); setScreen('playing');
  }

  function choose(i: number) {
    if (revealed) return;
    setSelected(i); setRevealed(true);
    setAnswers(prev => ({ ...prev, [q.id]: i }));
  }

  function next() {
    if (qIndex + 1 < questions.length) { setQIndex(i => i + 1); setSelected(null); setRevealed(false); }
    else setScreen('level-done');
  }

  async function finishGame() {
    setSubmitting(true); setSubmitError('');
    const total = runTotal;
    if (best === null || total > best) {
      setBest(total); setIsNewBest(true);
      localStorage.setItem('cysecx_best_score', String(total));
    } else setIsNewBest(false);

    try {
      const res = await fetch('/api/game/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setSubmitError(data.error || 'Progress could not be saved online. Local score is kept.');
      }
    } catch {
      setSubmitError('Progress could not be saved online. Local score is kept.');
    } finally {
      setSubmitting(false);
      setScreen('complete');
    }
  }

  function restart() {
    setScreen('select'); setAnswers({}); setSubmitError(''); setIsNewBest(false);
    setQIndex(0); setSelected(null); setRevealed(false);
  }

  if (screen === 'select') return (
    <div>
      {best !== null && (
        <p className="text-center text-sm text-fg-muted">
          Personal best: <span className="text-green-primary font-semibold">{best} pts</span>
        </p>
      )}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LEVELS.map(l => (
          <button key={l.level} onClick={() => startLevel(l.level)}
            className="rounded-lg border border-border bg-bg-card p-5 text-left hover:border-green-primary transition">
            <p className="text-xs text-fg-muted">Level {l.level} — {l.difficulty}</p>
            <h3 className="mt-1 font-semibold">{l.name}</h3>
            <p className="mt-2 text-xs text-fg-muted">Badge: {l.badge}</p>
            <p className="mt-3 text-xs text-green-primary inline-flex items-center gap-1">Play <ArrowRight size={12} /></p>
          </button>
        ))}
      </div>
    </div>
  );

  if (screen === 'playing' && q) return (
    <div className="rounded-xl border border-border bg-bg-card p-6">
      <div className="flex items-center justify-between text-sm">
        <span className="text-fg-muted">Level {level} — {LEVELS[level - 1].name}</span>
        <span className="text-green-primary font-mono">Score: {current.score}</span>
      </div>
      <div className="mt-3 h-1.5 w-full rounded-full bg-bg-secondary">
        <div className="h-1.5 rounded-full bg-green-primary transition-all"
          style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }} />
      </div>
      <p className="mt-2 text-xs text-fg-muted">Question {qIndex + 1} of {questions.length}</p>
      <h3 className="mt-5 text-lg font-semibold leading-snug">{q.question}</h3>
      <div className="mt-5 space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correctIndex;
          const isSelected = i === selected;
          return (
            <button key={i} onClick={() => choose(i)} disabled={revealed}
              className={cn(
                'w-full rounded-lg border px-4 py-3 text-left text-sm transition',
                !revealed && 'border-border hover:border-green-primary',
                revealed && isCorrect && 'border-green-primary bg-green-subtle/30',
                revealed && isSelected && !isCorrect && 'border-red-500 bg-red-500/10',
                revealed && !isCorrect && !isSelected && 'border-border opacity-60',
              )}>
              <span className="mr-3 font-mono text-xs text-fg-muted">{String.fromCharCode(65 + i)}</span>
              {opt}
              {revealed && isCorrect && <CheckCircle2 className="ml-2 inline" size={16} />}
              {revealed && isSelected && !isCorrect && <XCircle className="ml-2 inline" size={16} />}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="mt-5 rounded-lg border border-border bg-bg-secondary p-4 text-sm text-fg-light">
          <p className="font-semibold text-fg">Explanation</p>
          <p className="mt-1">{q.explanation}</p>
        </div>
      )}
      <div className="mt-6 flex justify-end">
        <Button onClick={next} disabled={!revealed}>
          {qIndex + 1 < questions.length ? 'Next Question' : 'Finish Level'}
        </Button>
      </div>
    </div>
  );

  if (screen === 'level-done') return (
    <div className="rounded-xl border border-border bg-bg-card p-8 text-center">
      <Trophy className="mx-auto text-green-primary" size={40} />
      <h2 className="mt-4 font-display text-2xl font-bold">Level {level} Complete</h2>
      <p className="mt-2 text-fg-light">
        You scored <span className="text-green-primary font-semibold">{current.score}</span> points
        ({current.correct}/{current.total} correct).
      </p>
      <p className="mt-2 text-sm text-fg-muted">
        Badge earned: <span className="text-green-primary">{BADGES[level]}</span>
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button onClick={() => startLevel(level)} variant="secondary">Retry Level</Button>
        {level < 5 ? (
          <Button onClick={() => startLevel(level + 1)}>Next Level</Button>
        ) : (
          <Button onClick={finishGame} disabled={submitting}>
            {submitting ? <><Loader2 size={16} className="animate-spin" /> Saving…</> : 'See Results'}
          </Button>
        )}
      </div>
      <button onClick={() => setScreen('select')} className="mt-4 text-sm text-fg-muted hover:text-fg">
        Back to level select
      </button>
    </div>
  );

  return (
    <div className="rounded-xl border border-border bg-bg-card p-8 text-center">
      <Trophy className="mx-auto text-green-primary" size={48} />
      <h2 className="mt-4 font-display text-2xl font-bold">Challenge Complete</h2>
      <p className="mt-2 text-fg-light">
        Total this run: <span className="text-green-primary font-semibold">{runTotal} pts</span>
        {isNewBest && <span className="ml-2 text-xs">(new personal best!)</span>}
      </p>
      <div className="mx-auto mt-4 max-w-xs space-y-1 text-sm text-fg-muted">
        {LEVELS.map(l => {
          const s = levelStats(l.level, answers);
          if (s.answered === 0) return null;
          return (
            <div key={l.level} className="flex justify-between">
              <span>Level {l.level}</span>
              <span className="text-fg">{s.score} pts</span>
            </div>
          );
        })}
      </div>
      {submitError && (
        <p className="mt-4 text-xs text-amber-400">{submitError}</p>
      )}
      <div className="mt-6">
        <Button onClick={restart}><RotateCcw size={16} /> Play Again</Button>
      </div>
    </div>
  );
}
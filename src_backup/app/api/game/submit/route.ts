import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { QUESTIONS, POINTS_PER_CORRECT } from '@/lib/game-data';
import { getSessionUser } from '@/lib/auth-server';
import { initAdminApp } from '@/lib/admin-app';

export const runtime = 'nodejs';

// Body: { answers: { [questionId]: chosenOptionIndex } } — answers for every level played, sent together.
const schema = z.object({
  answers: z.record(z.string(), z.number().int().min(0).max(10)),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json().catch(() => ({}));
    const parsed = schema.safeParse(json);
    if (!parsed.success) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });

    const { answers } = parsed.data;

    // Authoritative scoring — never trust a client-supplied score.
    const serverQuestions = new Map(QUESTIONS.map(q => [q.id, q]));
    let totalScore = 0;
    let correctCount = 0;
    let totalQuestions = 0;
    const perAnswer: Record<string, boolean> = {};
    const accepted: Record<string, number> = {};
    for (const [qid, chosen] of Object.entries(answers)) {
      const q = serverQuestions.get(qid);
      if (!q) continue;
      totalQuestions += 1;
      accepted[qid] = chosen;
      const isCorrect = chosen === q.correctIndex;
      perAnswer[qid] = isCorrect;
      if (isCorrect) { totalScore += POINTS_PER_CORRECT; correctCount += 1; }
    }

    // Persist for authenticated users only. Guests play locally.
    const user = await getSessionUser().catch(() => null);
    let sessionId = '';
    if (user && process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT) {
      try {
        const { getFirestore, FieldValue } = await import('firebase-admin/firestore');
        const db = getFirestore(initAdminApp());
        const ref = await db.collection('gameSessions').add({
          userId: user.uid,
          answers: accepted, // only known question ids are stored
          perAnswer,
          totalScore,
          correctCount,
          totalQuestions,
          completedAt: FieldValue.serverTimestamp(),
        });
        sessionId = ref.id;
      } catch (e) {
        console.error('[game/submit] persist failed', e instanceof Error ? e.message : '');
      }
    }

    return NextResponse.json({
      ok: true,
      score: totalScore,
      correct: correctCount,
      answered: totalQuestions,
      perAnswer,
      sessionId,
      persisted: Boolean(sessionId),
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

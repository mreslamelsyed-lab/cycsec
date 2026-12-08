import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  getFirestore,
  FieldValue,
} from 'firebase-admin/firestore';

import { getSessionUser } from '@/lib/auth-server';
import { initAdminApp } from '@/lib/admin-app';
import { QUESTIONS_BY_LEVEL, PASSING_SCORE } from '@/lib/game-data';
import { ANSWER_KEY } from '@/lib/game-answer-key';

export const runtime = 'nodejs';

const schema = z.object({
  level: z.number().int().min(1).max(5),
  answers: z.record(
    z.string(),
    z.number().int().min(0).max(3)
  ),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid submission' },
        { status: 400 }
      );
    }

    const { level, answers } = parsed.data;
    const questions = QUESTIONS_BY_LEVEL(level);

    if (questions.length !== 10) {
      return NextResponse.json(
        { error: 'Invalid level configuration' },
        { status: 500 }
      );
    }

    const expectedIds = questions.map(q => q.id);
    const submittedIds = Object.keys(answers);

    // Require exactly one answer for every question.
    if (
      submittedIds.length !== expectedIds.length ||
      expectedIds.some(id => !Object.prototype.hasOwnProperty.call(answers, id)) ||
      submittedIds.some(id => !expectedIds.includes(id))
    ) {
      return NextResponse.json(
        { error: 'Please answer all questions in this level' },
        { status: 400 }
      );
    }

    let correctCount = 0;

    const results: Record<
      string,
      { correct: boolean; correctIndex: number; explanation: string }
    > = {};

    for (const question of questions) {
      const correctIndex = ANSWER_KEY[question.id];

      if (
        typeof correctIndex !== 'number' ||
        correctIndex < 0 ||
        correctIndex >= question.options.length
      ) {
        throw new Error(`Invalid answer key for ${question.id}`);
      }

      const correct = answers[question.id] === correctIndex;

      if (correct) correctCount++;

      results[question.id] = {
        correct,
        correctIndex,
        explanation: question.explanation,
      };
    }

    const passed = correctCount >= PASSING_SCORE;
    const db = getFirestore(initAdminApp());

    const progressRef = db.collection('userGameProgress').doc(user.uid);
    const sessionRef = db.collection('gameSessions').doc();

    const savedProgress = await db.runTransaction(async transaction => {
      const progressSnapshot = await transaction.get(progressRef);

      const oldData = progressSnapshot.exists
        ? progressSnapshot.data()!
        : {};

      const unlockedLevel = Math.min(
        5,
        Math.max(1, Number(oldData.unlockedLevel) || 1)
      );

      const oldCompleted: number[] = Array.isArray(oldData.completedLevels)
        ? oldData.completedLevels.filter(
            (value: unknown) =>
              Number.isInteger(value) &&
              Number(value) >= 1 &&
              Number(value) <= 5
          )
        : [];

      // Server-side progression enforcement.
      if (level > unlockedLevel) {
        throw new Error('LEVEL_LOCKED');
      }

      const completedLevels = new Set(oldCompleted);

      let nextUnlockedLevel = unlockedLevel;

      if (passed) {
        completedLevels.add(level);
        nextUnlockedLevel = Math.max(
          unlockedLevel,
          Math.min(5, level + 1)
        );
      }

      const finalCompleted = Array.from(completedLevels).sort(
        (a, b) => a - b
      );

      transaction.set(progressRef, {
        userId: user.uid,
        unlockedLevel: nextUnlockedLevel,
        completedLevels: finalCompleted,
        updatedAt: FieldValue.serverTimestamp(),
      }, { merge: true });

      transaction.set(sessionRef, {
        userId: user.uid,
        level,
        answers,
        results,
        correctCount,
        totalQuestions: 10,
        passed,
        completedAt: FieldValue.serverTimestamp(),
      });

      return {
        unlockedLevel: nextUnlockedLevel,
        completedLevels: finalCompleted,
      };
    });

    return NextResponse.json({
      ok: true,
      level,
      correctCount,
      totalQuestions: 10,
      passed,
      results,
      progress: savedProgress,
    }, {
      headers: { 'Cache-Control': 'no-store' },
    });

  } catch (error) {
    if (error instanceof Error && error.message === 'LEVEL_LOCKED') {
      return NextResponse.json(
        { error: 'This level is locked. Complete the previous level first.' },
        { status: 403 }
      );
    }

    console.error('[game/submit]', error);

    return NextResponse.json(
      { error: 'Could not submit your answers' },
      { status: 500 }
    );
  }
}
import { NextResponse } from 'next/server';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getSessionUser } from '@/lib/auth-server';
import { initAdminApp } from '@/lib/admin-app';

export const runtime = 'nodejs';

const MAX_LEVEL = 5;

export async function GET() {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const db = getFirestore(initAdminApp());
    const ref = db.collection('userGameProgress').doc(user.uid);

    const progress = await db.runTransaction(async transaction => {
      const snapshot = await transaction.get(ref);

      if (!snapshot.exists) {
        const initial = {
          userId: user.uid,
          unlockedLevel: 1,
          completedLevels: [],
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        };

        transaction.set(ref, initial);

        return {
          unlockedLevel: 1,
          completedLevels: [] as number[],
        };
      }

      const data = snapshot.data()!;
      const unlockedLevel = Math.min(
        MAX_LEVEL,
        Math.max(1, Number(data.unlockedLevel) || 1)
      );

      const completedLevels = Array.isArray(data.completedLevels)
        ? data.completedLevels.filter(
            (level: unknown) =>
              Number.isInteger(level) &&
              Number(level) >= 1 &&
              Number(level) <= MAX_LEVEL
          )
        : [];

      return {
        unlockedLevel,
        completedLevels,
      };
    });

    return NextResponse.json(progress, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('[game/progress]', error);

    return NextResponse.json(
      { error: 'Could not load game progress' },
      { status: 500 }
    );
  }
}
import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { updateUserStreak, getUserStreak } from '@/lib/supabase/queries';

// GET - streak bilgisini getir
export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const streak = await getUserStreak(userId);
    return NextResponse.json({ success: true, streak: streak || { current_streak: 0, longest_streak: 0 } });
  } catch (error) {
    console.error('Error fetching streak:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

// POST - streak güncelle (test tamamlandığında)
export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const newStreak = await updateUserStreak(userId);
    return NextResponse.json({ success: true, current_streak: newStreak });
  } catch (error) {
    console.error('Error updating streak:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

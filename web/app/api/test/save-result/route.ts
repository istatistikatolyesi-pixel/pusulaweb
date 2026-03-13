import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { saveTestResult } from '@/lib/supabase/queries';

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      categoryId,
      scaleId,
      score,          // Client 'score' olarak gönderir
      totalScore,     // Geriye uyumluluk için 'totalScore' da kabul et
      resultCategory,
      resultTitle,
      resultContent,
      isPusulaKids,
    } = body;

    // score veya totalScore kabul et (client 'score' gönderir)
    const finalScore = score !== undefined ? score : totalScore;

    // Validasyon
    if (!categoryId || !scaleId || finalScore === undefined || !resultCategory || !resultTitle || !resultContent) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const result = await saveTestResult(
      userId,
      categoryId,
      scaleId,
      finalScore,
      resultCategory,
      resultTitle,
      resultContent,
      isPusulaKids ?? false
    );

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Failed to save result' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error('Error saving test result:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}


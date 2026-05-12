import { NextRequest, NextResponse } from 'next/server';
import { runZayaMonitor } from '@/lib/zaya-monitor';
import { sendTeamsNotification } from '@/lib/teams-notifier';

export const maxDuration = 60; // Playwright tests can take up to 60 seconds

export async function GET(request: NextRequest) {
  // Verify the request is from Vercel Cron
  const authHeader = request.headers.get('authorization');
  
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    console.log('[Zaya Monitor Cron] Starting scheduled monitoring check');
    
    const result = await runZayaMonitor();
    
    console.log('[Zaya Monitor Cron] Monitoring check completed', {
      success: result.success,
      errorCount: result.errors.length,
    });

    return NextResponse.json(
      {
        success: result.success,
        timestamp: result.timestamp,
        errorCount: result.errors.length,
        errors: result.errors,
        details: result.details,
      },
      { status: result.success ? 200 : 206 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('[Zaya Monitor Cron] Cron execution failed:', errorMessage);

    const timestamp = new Date().toISOString();
    await sendTeamsNotification({
      title: 'Zaya Monitoring — run crashed',
      description:
        'The scheduled check threw before completing. See server logs for details.',
      status: 'error',
      timestamp,
      details: {
        outcome: 'FAILED',
        phase: 'cron-handler',
        error: errorMessage,
      },
    });

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        timestamp,
      },
      { status: 500 }
    );
  }
}

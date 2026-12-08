import { NextResponse } from 'next/server';
import { leadFormSchema } from '@/lib/validation';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = leadFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed. Please check the highlighted fields.',
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  // Honeypot or inhumanly fast submission (<1.5s) check: return 200 silently without processing spam
  if (
    (parsed.data.website && parsed.data.website.trim().length > 0) ||
    (typeof parsed.data.formLoadedAt === 'number' &&
      Date.now() - parsed.data.formLoadedAt < 1500)
  ) {
    return NextResponse.json({ status: 'ok' }, { status: 200 });
  }

  const leadRecord = {
    timestamp: new Date().toISOString(),
    projectType: parsed.data.projectType,
    location: parsed.data.location,
    areaSqFt: parsed.data.areaSqFt ?? '',
    budgetRange: parsed.data.budgetRange ?? '',
    timeline: parsed.data.timeline ?? '',
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    message: parsed.data.message,
    source: 'greendotbuild.com',
  };

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const sheetRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadRecord),
        redirect: 'follow',
      });

      if (!sheetRes.ok) {
        console.error(
          '[lead-submission] Google Sheets webhook error:',
          sheetRes.status,
          await sheetRes.text().catch(() => '')
        );
        return NextResponse.json(
          {
            error:
              'We could not save your enquiry right now. Please try again or reach us on WhatsApp.',
          },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error('[lead-submission] Google Sheets fetch failed:', err);
      return NextResponse.json(
        {
          error:
            'Network error while saving your enquiry. Please try again or reach us on WhatsApp.',
        },
        { status: 502 }
      );
    }
  } else {
    console.warn(
      '[lead-submission] GOOGLE_SHEETS_WEBHOOK_URL is not set. Logging lead locally:',
      leadRecord
    );
  }

  return NextResponse.json(
    {
      status: 'received',
      projectType: parsed.data.projectType,
      location: parsed.data.location,
    },
    { status: 201 }
  );
}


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

  // Honeypot check: return 200 silently without processing spam
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ status: 'ok' }, { status: 200 });
  }

  // In production, integrate CRM / email notification / database persistence here.
  return NextResponse.json(
    {
      status: 'received',
      projectType: parsed.data.projectType,
      location: parsed.data.location,
    },
    { status: 201 }
  );
}


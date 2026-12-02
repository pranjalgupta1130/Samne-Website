import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getVerifiedOfficialSession } from '@/lib/official-accounts';
import { deletePublishedInsight } from '@/lib/insights-store';

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const session = await getVerifiedOfficialSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: 'Authentication required.' },
      { status: 401 }
    );
  }

  if (!/^[a-z0-9-]+$/.test(params.slug)) {
    return NextResponse.json(
      { ok: false, message: 'Invalid article slug.' },
      { status: 400 }
    );
  }

  const deleted = await deletePublishedInsight(params.slug);
  if (!deleted) {
    return NextResponse.json(
      { ok: false, message: 'Published article not found.' },
      { status: 404 }
    );
  }

  revalidatePath('/insights');
  revalidatePath(`/insights/${params.slug}`);
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ ok: true });
}

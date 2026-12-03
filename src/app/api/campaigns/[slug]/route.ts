import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getVerifiedOfficialSession } from '@/lib/official-accounts';
import { deletePublishedCampaign } from '@/lib/campaigns-store';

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
      { ok: false, message: 'Invalid case study slug.' },
      { status: 400 }
    );
  }

  const deleted = await deletePublishedCampaign(params.slug);
  if (!deleted) {
    return NextResponse.json(
      { ok: false, message: 'Case study not found.' },
      { status: 404 }
    );
  }

  revalidatePath('/');
  revalidatePath('/campaigns');
  revalidatePath(`/campaigns/${params.slug}`);
  revalidatePath('/sitemap.xml');

  return NextResponse.json({ ok: true });
}

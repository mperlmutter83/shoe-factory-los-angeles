import { NextRequest, NextResponse } from 'next/server';

// Authorizes an Affirm transaction after the customer completes checkout.
// The checkout_token arrives from Affirm's redirect back to /pay/confirm.
export async function POST(request: NextRequest) {
  try {
    const { checkout_token } = await request.json();
    if (!checkout_token || typeof checkout_token !== 'string') {
      return NextResponse.json({ error: 'Missing checkout token' }, { status: 400 });
    }

    const pub = process.env.NEXT_PUBLIC_AFFIRM_PUBLIC_KEY;
    const priv = process.env.AFFIRM_PRIVATE_KEY;
    if (!pub || !priv) {
      console.error('Affirm keys not configured');
      return NextResponse.json({ error: 'Payment system not configured' }, { status: 500 });
    }

    const auth = 'Basic ' + Buffer.from(`${pub}:${priv}`).toString('base64');

    // Read the checkout first — the approved amount comes from Affirm, not the client.
    const coRes = await fetch(`https://api.affirm.com/api/v2/checkout/${checkout_token}`, {
      headers: { Authorization: auth },
    });
    if (!coRes.ok) {
      console.error('Affirm checkout read failed:', coRes.status);
      return NextResponse.json({ error: 'Could not verify checkout with Affirm' }, { status: 502 });
    }
    const checkout = await coRes.json();
    const total = checkout?.total;

    const txRes = await fetch('https://api.affirm.com/api/v1/transactions', {
      method: 'POST',
      headers: {
        Authorization: auth,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        transaction_id: checkout_token,
        currency: checkout?.currency || 'USD',
        total,
        items: checkout?.items || [],
        shipping: checkout?.shipping || {},
        order_id: checkout?.merchant?.external_reference || undefined,
      }),
    });

    const tx = await txRes.json();
    if (!txRes.ok) {
      console.error('Affirm authorize failed:', txRes.status, tx);
      return NextResponse.json({ error: tx?.message || 'Affirm authorization failed' }, { status: 502 });
    }

    // Record in the CRM pipeline + email notifications (non-blocking).
    const amountText = typeof total === 'number' ? `$${(total / 100).toFixed(2)}` : 'unknown amount';
    const summary = `AFFIRM PAYMENT ${amountText} — transaction ${tx.id || checkout_token}`;
    const headers = { 'Content-Type': 'application/json' };

    const crmUrl = `https://yescrew-dashboard.vercel.app/api/forms/${process.env.CRM_FORM_KEY}/submit`;
    fetch(crmUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name: checkout?.billing?.name?.full || checkout?.shipping?.name?.full || 'Affirm customer',
        email: checkout?.billing?.email || null,
        phone: checkout?.billing?.phone_number || 'n/a',
        service_needed: summary,
        submission_id: `affirm-${checkout_token}`,
        elapsed_ms: 0,
        company_website: '',
      }),
    }).catch((e) => console.error('CRM record failed:', e));

    if (process.env.RESEND_API_KEY) {
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, ...headers },
        body: JSON.stringify({
          from: 'Shoe Factory Los Angeles <info@yesidoinc.com>',
          to: ['Adam@elitefashiongroups.com', 'yescrewnetwork@gmail.com'],
          subject: `Affirm payment received — ${amountText}`,
          html: `<p><strong>${summary}</strong></p><p>Customer: ${checkout?.billing?.name?.full || 'n/a'} (${checkout?.billing?.email || 'no email'})</p><p>Capture the funds in the Affirm dashboard when the job is delivered (Charges → capture).</p>`,
        }),
      }).catch((e) => console.error('Notify email failed:', e));
    }

    return NextResponse.json({ ok: true, id: tx.id || null, amount: total ?? null });
  } catch (err) {
    console.error('Affirm confirm error:', err);
    return NextResponse.json({ error: 'Payment confirmation failed' }, { status: 500 });
  }
}

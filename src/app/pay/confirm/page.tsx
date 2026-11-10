'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function ConfirmInner() {
  const params = useSearchParams();
  const [state, setState] = useState<'working' | 'ok' | 'fail'>('working');
  const [detail, setDetail] = useState('');

  useEffect(() => {
    const token = params.get('checkout_token');
    if (!token) {
      setState('fail');
      setDetail('Missing checkout token.');
      return;
    }
    fetch('/api/affirm/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ checkout_token: token }),
    })
      .then(async (r) => {
        const data = await r.json();
        if (r.ok && data.ok) {
          setState('ok');
          setDetail(data.amount ? `Amount: $${(data.amount / 100).toFixed(2)}` : '');
        } else {
          setState('fail');
          setDetail(data.error || 'The payment could not be confirmed.');
        }
      })
      .catch(() => {
        setState('fail');
        setDetail('Network error — please call us to confirm your payment.');
      });
  }, [params]);

  return (
    <section className="bg-white py-24">
      <div className="max-w-xl mx-auto px-4 text-center">
        {state === 'working' && <h1 className="text-3xl font-bold">Confirming your payment…</h1>}
        {state === 'ok' && (
          <>
            <h1 className="text-4xl font-bold mb-4 text-green-700">Payment confirmed</h1>
            <p className="text-gray-600 mb-2">Thank you — your Affirm payment went through. {detail}</p>
            <p className="text-gray-600 mb-8">We will be in touch about your order shortly.</p>
            <Link href="/" className="text-emerald-600 font-bold underline">Back to homepage</Link>
          </>
        )}
        {state === 'fail' && (
          <>
            <h1 className="text-4xl font-bold mb-4 text-red-700">Something went wrong</h1>
            <p className="text-gray-600 mb-2">{detail}</p>
            <p className="text-gray-600">Call us at <a href="tel:+13239184993" className="text-emerald-600 font-bold">(323) 918-4993</a> and we will sort it out.</p>
          </>
        )}
      </div>
    </section>
  );
}

export default function PayConfirmPage() {
  return (
    <Suspense>
      <ConfirmInner />
    </Suspense>
  );
}

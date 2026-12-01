'use client';

import { useEffect, useState } from 'react';

declare global {
  interface Window {
    affirm?: any;
    _affirm_config?: any;
  }
}

const PUBLIC_KEY = process.env.NEXT_PUBLIC_AFFIRM_PUBLIC_KEY ?? '';

export default function PayPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [invoice, setInvoice] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const [affirmReady, setAffirmReady] = useState(false);

  useEffect(() => {
    window._affirm_config = {
      public_api_key: PUBLIC_KEY,
      script: 'https://cdn1.affirm.com/js/v2/affirm.js',
    };
    const s = document.createElement('script');
    s.src = 'https://cdn1.affirm.com/js/v2/affirm.js';
    s.async = true;
    s.onload = () => setAffirmReady(true);
    document.head.appendChild(s);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const dollars = parseFloat(amount.replace(/[^0-9.]/g, ''));
    if (Number.isNaN(dollars) || dollars < 50) {
      setStatus('error');
      setError('Affirm requires a minimum of $50. Please enter your invoice amount.');
      return;
    }
    if (!name.trim() || !email.trim() || !zip.trim()) {
      setStatus('error');
      setError('Please fill in name, email, and ZIP code.');
      return;
    }
    if (!window.affirm) {
      setStatus('error');
      setError('Payment system is still loading — please try again in a moment.');
      return;
    }

    setStatus('loading');
    const cents = Math.round(dollars * 100);

    // Affirm's error iframe (e.g. when keys are deactivated) never fires
    // onFail/onInvalid — without this timer the button stays stuck on
    // "Opening Affirm…" forever. With mode:'redirect' a successful
    // checkout leaves the page, so still being here means it failed.
    const failTimer = window.setTimeout(() => {
      setStatus('error');
      setError(
        'Affirm checkout did not open. Affirm may be temporarily unavailable — please call (323) 918-4993 and we can take your payment by card.'
      );
    }, 10000);

    window.affirm.checkout({
      merchant: {
        user_confirmation_url: `${window.location.origin}/pay/confirm`,
        user_cancel_url: `${window.location.origin}/pay`,
        name: 'Shoe Factory Los Angeles',
      },
      billing: {
        name: { full: name.trim() },
        email: email.trim(),
        phone_number: phone.trim() || undefined,
      },
      shipping: {
        name: { full: name.trim() },
        address: {
          line1: 'N/A — service',
          city: 'Los Angeles',
          state: 'CA',
          zipcode: zip.trim(),
          country: 'USA',
        },
      },
      items: [
        {
          display_name: invoice.trim() ? `Invoice ${invoice.trim()}` : 'Invoice payment',
          sku: invoice.trim() ? `invoice-${invoice.trim()}` : 'invoice-payment',
          unit_price: cents,
          qty: 1,
        },
      ],
      currency: 'USD',
      total: cents,
      metadata: { mode: 'redirect' },
    });

    window.affirm.checkout.open({
      onFail: () => {
        window.clearTimeout(failTimer);
        setStatus('error');
        setError('Checkout could not start. Please check your details and try again.');
      },
      onInvalid: () => {
        window.clearTimeout(failTimer);
        setStatus('error');
        setError('Some details look off — please review and try again.');
      },
    });
  };

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-3">Pay Your Invoice</h1>
        <p className="text-center text-gray-600 mb-8">
          Pay securely with Affirm — apply in minutes and split your purchase into easy payments.
          Affirm is available on invoices of $50 or more.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50 rounded-lg p-8">
          <div>
            <label className="block font-semibold mb-1">Full name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required
              className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="Jane Smith" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="jane@email.com" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="(310) 555-0123" />
            </div>
            <div>
              <label className="block font-semibold mb-1">ZIP code *</label>
              <input value={zip} onChange={(e) => setZip(e.target.value)} required
                className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="90001" />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1">Invoice / order # (if you have one)</label>
            <input value={invoice} onChange={(e) => setInvoice(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="e.g. 1042" />
          </div>
          <div>
            <label className="block font-semibold mb-1">Invoice amount (USD) *</label>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} required inputMode="decimal"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-lg" placeholder="1500.00" />
          </div>
          {status === 'error' && <p className="text-red-600 font-medium">{error}</p>}
          <button type="submit" disabled={status === 'loading' || !affirmReady}
            className="w-full bg-[#4A4AF4] text-white font-bold py-3 rounded-md hover:opacity-90 disabled:opacity-50 transition-opacity">
            {status === 'loading' ? 'Opening Affirm…' : 'Pay with Affirm'}
          </button>
          <p className="text-xs text-gray-500 text-center">
            You will be taken to Affirm to apply and confirm. Your rate and eligibility are determined by Affirm.
          </p>
        </form>
      </div>
    </section>
  );
}

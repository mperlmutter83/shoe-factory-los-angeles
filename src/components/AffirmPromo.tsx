'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    affirm?: any;
    _affirm_config?: any;
  }
}

// "Pay over time with Affirm" promo band. Clicking opens Affirm's info modal.
export default function AffirmPromo() {
  useEffect(() => {
    window._affirm_config = {
      public_api_key: process.env.NEXT_PUBLIC_AFFIRM_PUBLIC_KEY ?? '',
      script: 'https://cdn1.affirm.com/js/v2/affirm.js',
    };
    if (!document.querySelector('script[src*="affirm.js"]')) {
      const s = document.createElement('script');
      s.src = 'https://cdn1.affirm.com/js/v2/affirm.js';
      s.async = true;
      s.onload = () => window.affirm?.ui?.ready?.();
      document.head.appendChild(s);
    }
  }, []);

  return (
    <section className="bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-white text-2xl font-bold mb-2">Pay over time with Affirm</p>
        <p className="text-gray-300 mb-6">
          Split your order into easy monthly payments. Apply in minutes — checking eligibility won&apos;t affect your credit score.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/pay" className="bg-[#4A4AF4] text-white font-bold px-7 py-3 rounded-md hover:opacity-90 transition-opacity">
            Pay an Invoice with Affirm
          </a>
          <a className="affirm-site-modal text-white underline underline-offset-4 cursor-pointer self-center" data-page-type="banner">
            Learn more about Affirm
          </a>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <Image src="/images/logo.png" alt="Shoe Factory Los Angeles" width={975} height={576} className="h-16 w-auto bg-white rounded-md px-3 py-2 mb-4" />
          <p className="text-gray-400">Expert footwear manufacturing since 2008</p>
        </div>
        <div><h4 className="font-bold mb-4">Contact</h4><a href="tel:+13239184993" className="text-amber-400">(323) 918-4993</a><p className="text-gray-400">Los Angeles, CA</p><p className="mt-3"><a href="/pay" className="text-gray-400 hover:text-emerald-400 underline underline-offset-4">Pay an invoice with Affirm</a></p></div>
        <div><h4 className="font-bold mb-4">Follow Us</h4><div className="flex gap-4"><a href="#" className="text-gray-400 hover:text-white">FB</a><a href="#" className="text-gray-400 hover:text-white">X</a><a href="#" className="text-gray-400 hover:text-white">IG</a></div>
          <p className="mt-6"><Link href="/looking-for-work" className="text-gray-400 hover:text-amber-400 underline underline-offset-4">Looking for Work</Link></p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-700 text-center text-gray-500"><p>© 2026 Shoe Factory Los Angeles</p></div>
    </footer>
  );
}

'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  // On the homepage the header floats over the scroll film: transparent with
  // white text at the top, dark once the visitor scrolls (or opens the menu).
  const overlay = usePathname() === '/';
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);

  const headerClass = overlay
    ? `fixed top-0 inset-x-0 z-50 text-white transition-colors duration-500 ${
        scrolled || open ? 'bg-gray-900/85 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`
    : 'bg-white sticky top-0 z-50 shadow-sm';

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" aria-label="Shoe Factory Los Angeles" className="inline-block bg-white rounded-md px-2.5 py-1.5 shadow-sm">
          <Image src="/images/logo.png" alt="Shoe Factory Los Angeles" width={975} height={576} priority className="h-11 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="hover:text-amber-600">Home</Link>
          <Link href="/about" className="hover:text-amber-600">About Us</Link>
          <Link href="/services" className="hover:text-amber-600">Services</Link>
          <Link href="/blog" className="hover:text-amber-600">Blog</Link>
          <Link href="/contact" className="hover:text-amber-600">Contact Us</Link>
          <Link href="/book" className="bg-amber-600 text-white px-4 py-2 font-medium hover:bg-amber-700">Book Now</Link>
          <a href="tel:+13239184993" className={`${overlay ? 'text-amber-400' : 'text-amber-600'} font-bold`}>(323) 918-4993</a>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">☰</button>
      </div>
      {open && <nav className="md:hidden px-4 pb-4 space-y-2"><Link href="/" className="block">Home</Link><Link href="/about" className="block">About</Link><Link href="/services" className="block">Services</Link><Link href="/blog" className="block">Blog</Link><Link href="/contact" className="block">Contact</Link><Link href="/book" className={`block ${overlay ? 'text-amber-400' : 'text-amber-600'} font-bold`}>Book Now</Link></nav>}
    </header>
  );
}

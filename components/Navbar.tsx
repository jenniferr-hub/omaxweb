'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Lock, Phone, Mail } from 'lucide-react';
import { navLinks, site } from '@/lib/site';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Main header */}
      <header
        className={`sticky top-0 z-50 border-b border-white/10 bg-navy-950 transition-shadow ${
          scrolled ? 'shadow-[0_12px_30px_rgba(0,40,64,0.35)]' : ''
        }`}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label="O-Max Staffing — Home">
            <Image
              src="/images/logo-white.png"
              alt="O-Max Staffing — Staff your office the smart way"
              width={1800}
              height={262}
              priority
              className="h-[30px] w-auto"
            />
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_6px_18px_rgba(0,40,64,0.18)] lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] transition xl:px-3.5 ${
                    active
                      ? 'bg-amber-400 font-extrabold text-ink'
                      : 'font-bold text-navy-950/75 hover:bg-brand-50 hover:text-navy-950'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={site.applyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex whitespace-nowrap rounded-full border-2 border-white/30 px-4 py-2 text-[13.5px] font-extrabold text-white transition hover:bg-white hover:text-navy-950"
            >
              Apply Now
            </a>
            <a
              href={site.clientLogin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-white/30 px-4 py-2 text-[13.5px] font-extrabold text-white transition hover:bg-white hover:text-navy-950"
            >
              <Lock size={14} className="text-amber-400" />
              Client Login
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-full border-2 border-white/25 p-2.5 text-white transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 bg-navy-950 px-5 pb-6 pt-4 lg:hidden">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-full px-4 py-3 text-[15px] font-bold ${
                    pathname === l.href
                      ? 'bg-amber-400 text-ink'
                      : 'text-slate-100 hover:bg-white/10'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={site.applyUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-full border-2 border-white/30 px-4 py-3 text-center text-[14px] font-extrabold text-white"
              >
                Apply Now
              </a>
              <a
                href={site.clientLogin}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-white/30 px-4 py-3 text-[14px] font-extrabold text-white"
              >
                <Lock size={15} className="text-amber-400" /> Client Login
              </a>
            </div>
            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-[13.5px] text-slate-100">
              <a href={site.phoneDRHref} className="flex items-center gap-2">
                <Phone size={14} className="text-amber-400" /> {site.phoneDR}
              </a>
              <a href={`mailto:${site.emailSales}`} className="flex items-center gap-2">
                <Mail size={14} className="text-amber-400" /> {site.emailSales}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

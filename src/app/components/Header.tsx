'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Início', href: '#hero' },
    { name: 'Áreas de Atuação', href: '#expertise' },
    { name: 'O Escritório', href: '#about' },
    { name: 'Advogados', href: '#team' },
    { name: 'Dúvidas', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#FBFBFA]/10 bg-[#1E2522] shadow-lg backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-22 items-center justify-between py-4">
          {/* LOGO */}
          <div className="shrink-0">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="group flex flex-col text-left"
            >
              <span className="font-serif text-xl font-bold leading-none tracking-wider text-[#FBFBFA] sm:text-2xl">
                ADVOGADOS
              </span>
              <span className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059] sm:text-xs">
                & ASSOCIADOS
              </span>
            </Link>
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center space-x-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-semibold tracking-wide text-[#FBFBFA]/80 transition-colors duration-200 hover:text-[#C5A059]"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="#cta"
              className="inline-flex items-center justify-center rounded bg-[#C5A059] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#1E2522] shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-[#A38243] hover:text-[#FBFBFA]"
            >
              Agendar Consulta
            </Link>
          </nav>

          {/* MOBILE BUTTON */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              className="inline-flex items-center justify-center rounded-md p-2 text-[#FBFBFA] transition-colors hover:text-[#C5A059] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
            >
              {!isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-b border-[#FBFBFA]/10 bg-[#1E2522] transition-all duration-300 ease-in-out md:hidden ${
          isOpen
            ? 'max-h-125 opacity-100'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-2 pt-2 pb-4 shadow-inner sm:px-3">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-4 py-3 text-base font-medium text-[#FBFBFA]/80 transition-colors hover:bg-[#FBFBFA]/5 hover:text-[#C5A059]"
            >
              {item.name}
            </Link>
          ))}

          <div className="px-4 pt-4">
            <Link
              href="#cta"
              onClick={() => setIsOpen(false)}
              className="block w-full rounded bg-[#C5A059] px-4 py-3.5 text-center text-sm font-bold uppercase tracking-widest text-[#1E2522] shadow-sm transition-colors hover:bg-[#A38243] hover:text-[#FBFBFA]"
            >
              Agendar Consulta
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
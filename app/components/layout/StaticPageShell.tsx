import type { ReactNode } from 'react';
import Link from 'next/link';
import FooterSection from '../home/FooterSection';

interface StaticPageShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function StaticPageShell({
  title,
  description,
  children,
}: StaticPageShellProps) {
  return (
    <div className="static-page-wrapper">
      <main className="min-h-[80vh] px-6 py-24 md:px-20">
        <section className="mx-auto max-w-4xl space-y-10">
          <header className="space-y-4">
            <h1 className="text-4xl font-black tracking-tight text-stone-900 md:text-6xl">
              {title}
            </h1>
            <p className="max-w-3xl text-lg font-medium leading-8 text-stone-700 md:text-xl">
              {description}
            </p>
          </header>

          <div className="space-y-6 rounded-[2rem] border border-stone-200 bg-white/85 p-8 shadow-lg shadow-stone-200/50 backdrop-blur">
            {children}
          </div>

          <div>
            <Link
              href="/"
              className="inline-flex rounded-2xl bg-[#005aff] px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#0044cc]/80"
            >
              Back Home
            </Link>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}

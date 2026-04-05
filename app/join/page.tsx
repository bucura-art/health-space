import FooterSection from '../components/home/FooterSection';

export default function JoinPage() {
  return (
    <div className="join-page-wrapper">
      <main className="min-h-[80vh] px-6 py-24 md:px-20 flex items-center">
        <section className="mx-auto max-w-5xl space-y-10 w-full">
          <div className="inline-flex rounded-full bg-stone-700 px-4 py-1 text-xs font-black uppercase tracking-[0.3em] text-white">
           Thanks for your interest!
          </div>

          <div className="space-y-4">
            <h1 className="max-w-4xl text-4xl font-black tracking-tight text-stone-900 md:text-6xl">
              We are launching soon. Join the waitlist to be the first to know when we go live!
            </h1>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}

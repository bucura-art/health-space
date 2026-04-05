import StaticPageShell from '../components/layout/StaticPageShell';

export default function TermsPage() {
  return (
    <StaticPageShell
      title="Terms of service"
      description="Last updated: April 2026"
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-black text-stone-900">Under Development</h2>
        <p className="text-base font-medium leading-7 text-stone-700">
          This page is under development, our team is preparing legal terms that will govern the use of our services.
        </p>
        <p>
          We are committed to providing a safe and transparent experience for our users, and we will ensure that our terms of service reflect these values.
        </p>
      </section>
    </StaticPageShell>
  );
}

import StaticPageShell from '../components/layout/StaticPageShell';

export default function PolicyPage() {
  return (
    <StaticPageShell
      title="Privacy policy"
      description="Last updated: April 2026"
    >

      <section className="space-y-3">
        <h2 className="text-2xl font-black text-stone-900">Under Development</h2>
        <p className="text-base font-medium leading-7 text-stone-700">
          This page is under development, Our team is preparing privacy measures that will govern the use of our services.
        </p>
        <p>
          We are committed to protecting your privacy and ensuring that your data is handled with care. We will ensure that our privacy policy reflects these values and provides clear information about how we collect, use, and protect your data.
        </p>
      </section>
    </StaticPageShell>
  );
}

import StaticPageShell from '../components/layout/StaticPageShell';

export default function FeedbackPage() {
  return (
    <StaticPageShell
      title="Feedback"
      description=""
    >

      <section className="space-y-3">
        <h2 className="text-2xl font-black text-stone-900">Under Development</h2>
        <p className="text-base font-medium leading-7 text-stone-700">
         This page is under development, you will be able to share what works, what breaks and what you want next. 
        </p>
      </section>
    </StaticPageShell>
  );
}

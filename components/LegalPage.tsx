export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-black">{title}</h1>
      <p className="mt-1 text-sm text-emeralddeep/50">Last updated: {updated}</p>
      <div className="mt-6 space-y-4 leading-relaxed text-emeralddeep/80 [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-emeralddeep">{children}</div>
    </article>
  );
}

type ConceptCardProps = {
  title: string;
  children: React.ReactNode;
};

export function ConceptCard({ title, children }: ConceptCardProps) {
  return (
    <section className="rounded-md border border-[var(--line)] bg-white p-6">
      <h2 className="text-2xl font-black text-[#1b1d21]">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

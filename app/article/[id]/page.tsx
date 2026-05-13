import { AdSlot } from "@/components/ads/AdSlot";

type ArticlePageProps = {
  params: Promise<{ id: string }>;
};

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-black uppercase text-[var(--accent)]">
        Article example
      </p>
      <h1 className="mt-3 text-5xl font-black leading-tight text-[#15171a]">
        {id.replaceAll("-", " ")}
      </h1>
      <p className="mt-5 text-lg leading-8 text-[#59636a]">
        Article pages usually have the clearest contextual signals. That makes them useful for
        teaching route-based ad placement.
      </p>
      <AdSlot placement="article" />
      <p className="leading-8 text-[#59636a]">
        A responsible publisher balances monetization with reading flow. In-content ads should
        appear between natural sections, reserve enough space, and avoid pushing the reader around
        as scripts load.
      </p>
      <AdSlot placement="footer" lazy />
    </article>
  );
}

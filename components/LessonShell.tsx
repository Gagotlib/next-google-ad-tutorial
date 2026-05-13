import Link from "next/link";
import { lessonLinks } from "@/lib/course";

type LessonShellProps = {
  eyebrow: string;
  title: string;
  summary: string;
  children: React.ReactNode;
};

export function LessonShell({ eyebrow, title, summary, children }: LessonShellProps) {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[240px_1fr]">
      <aside className="lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-md border border-[var(--line)] bg-white p-4">
          <p className="text-xs font-black uppercase text-[var(--accent)]">
            Course map
          </p>
          <nav className="mt-4 grid gap-2 text-sm">
            {lessonLinks.map((lesson) => (
              <Link
                key={lesson.href}
                className="rounded-md px-3 py-2 font-semibold text-[#485058] hover:bg-[#f1f4ef]"
                href={lesson.href}
              >
                {lesson.title}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
      <article className="min-w-0">
        <div className="mb-8">
          <p className="text-sm font-black uppercase text-[var(--accent)]">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight text-[#15171a] md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#59636a]">{summary}</p>
        </div>
        <div className="lesson-prose grid gap-6">{children}</div>
      </article>
    </div>
  );
}

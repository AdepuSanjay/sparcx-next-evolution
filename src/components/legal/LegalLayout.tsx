import { useEffect, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import { LEGAL, LEGAL_LINKS } from "@/config/legal";

export type LegalSection = { id: string; title: string; body: ReactNode };

export const Mail = () => (
  <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
);

type Props = { title: string; path: string; intro: ReactNode; sections: LegalSection[]; children?: ReactNode };

const LegalLayout = ({ title, path, intro, sections, children }: Props) => {
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previous = { title: document.title, href: canonical?.href };
    document.title = `${title} | SPARCX Solutions`;
    if (canonical) canonical.href = `https://sparcx.in${path}`;
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    return () => {
      document.title = previous.title;
      if (canonical && previous.href) canonical.href = previous.href;
    };
  }, [title, path]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link to="/" aria-label="SPARCX Solutions home"><BrandLogo className="h-8" /></Link>
          <nav aria-label="Legal pages" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {LEGAL_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) =>
                `border-b-2 py-1 ${isActive ? "border-primary font-semibold" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
        <h1 className="!text-4xl sm:!text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated {LEGAL.updated}</p>
        <div className="mt-6 max-w-[68ch] border-l-4 border-primary pl-5 text-lg">{intro}</div>

        <div className="mt-12 gap-14 lg:grid lg:grid-cols-[15rem_1fr]">
          <nav aria-label="On this page" className="mb-10 lg:sticky lg:top-8 lg:mb-0 lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto">
            <h2 className="!text-base">On this page</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
              {sections.map((s) => (
                <li key={s.id}><a className="hover:text-foreground hover:underline" href={`#${s.id}`}>{s.title}</a></li>
              ))}
            </ol>
          </nav>

          <main className="min-w-0 max-w-[68ch] break-words [&_a]:underline [&_a]:decoration-primary [&_a]:underline-offset-4 [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-6 border-t border-border py-8 first:border-t-0 first:pt-0">
                <h2 className="!text-2xl">{i + 1}. {s.title}</h2>
                {s.body}
              </section>
            ))}
            {children}
          </main>
        </div>
      </div>

      <footer className="border-t border-border px-5 py-8 text-center text-sm text-muted-foreground">
        © 2026 {LEGAL.entity}, {LEGAL.location}
      </footer>
    </div>
  );
};

export default LegalLayout;

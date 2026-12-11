import type { CSSProperties } from "react";
import { LinkCard } from "@/components/LinkCard";
import { PortraitStage } from "@/components/PortraitStage";
import { links, profile } from "@/config/links";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const cardSpanById: Record<string, string> = {
  portfolio: "col-span-2 md:col-span-6 lg:col-span-6",
  github: "col-span-1 md:col-span-3 lg:col-span-3",
  linkedin: "col-span-1 md:col-span-3 lg:col-span-3",
  instagram: "col-span-2 md:col-span-2 lg:col-span-4",
  cv: "col-span-1 md:col-span-2 lg:col-span-4",
  whatsapp: "col-span-1 md:col-span-2 lg:col-span-4",
};

export default function Home() {
  const roles = profile.role.split(" / ");

  return (
    <main className="relative min-h-dvh overflow-x-hidden">
      <div aria-hidden="true" className="bg-arch-grid" />
      <div aria-hidden="true" className="bg-depth-wash" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-[74rem] flex-col px-4 pb-8 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-8 sm:pb-10 sm:pt-7">
        {/* Top editorial utility bar */}
        <header
          className="enter flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4"
          style={delay(0)}
        >
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="inline-block size-2 rounded-full bg-cyan" />
              <span className="inline-block size-2 rounded-full bg-orange" />
            </span>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/90">
              Jebril.Aabed
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-card/80 px-3 py-1 font-mono text-[0.6875rem] text-mute">
            <span aria-hidden="true" className="status-pulse inline-block size-1.5 rounded-full bg-cyan" />
            <span className="hidden sm:inline">{profile.status}</span>
            <span className="sm:hidden">Available</span>
          </div>
        </header>

        {/* Hero Section: Asymmetric Split Composition */}
        <section
          aria-labelledby="hero-headline"
          className="mt-7 grid items-center gap-8 sm:mt-10 md:grid-cols-12 md:gap-8 lg:mt-12 lg:gap-12"
        >
          {/* Portrait Stage: appears first on mobile for visual anchor, right on md/lg */}
          <div className="enter order-1 md:order-2 md:col-span-5" style={delay(90)}>
            <PortraitStage src={profile.photo} name={profile.name} />
          </div>

          {/* Typographic Column */}
          <div className="order-2 md:order-1 md:col-span-7">
            <div className="enter flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.13em] text-mute sm:text-xs" style={delay(60)}>
              {roles.map((role, idx) => (
                <span key={role} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className={idx === 1 ? "text-cyan" : "text-orange"}>
                      /
                    </span>
                  )}
                  <span>{role}</span>
                </span>
              ))}
            </div>

            <h1
              id="hero-headline"
              className="enter mt-4 font-display text-[2.65rem] font-extrabold leading-[0.94] tracking-[-0.04em] text-paper sm:mt-5 sm:text-[3.75rem] lg:text-[4.65rem]"
              style={delay(130)}
            >
              Building
              <br />
              Digital
              <br />
              Experiences<span className="text-orange">.</span>
            </h1>

            <div className="enter mt-5 flex items-start gap-3.5 sm:mt-7" style={delay(200)}>
              <span aria-hidden="true" className="mt-1.5 h-8 w-[2px] shrink-0 bg-gradient-to-b from-cyan to-orange" />
              <div className="min-w-0">
                <p className="font-display text-base font-bold tracking-tight text-paper sm:text-lg">
                  {profile.name}
                </p>
                <p className="mt-1 max-w-[44ch] text-sm leading-relaxed text-mute sm:text-[0.9375rem]">
                  {profile.tagline}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Links Section: Editorial Bento Index */}
        <section aria-label="Links" className="mt-10 sm:mt-14">
          <div className="enter mb-4 flex items-center gap-3" style={delay(250)}>
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cyan">
              Index // 01–06
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-white/[0.08]" />
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-mute">
              Destinations
            </span>
          </div>

          <nav aria-label="Primary links">
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-6 lg:grid-cols-12 lg:gap-3.5">
              {links.map(({ icon: Icon, ...rest }, i) => (
                <li
                  key={rest.id}
                  className={`enter ${cardSpanById[rest.id] ?? "col-span-2 md:col-span-3 lg:col-span-4"}`}
                  style={delay(290 + i * 55)}
                >
                  <LinkCard
                    link={rest}
                    icon={<Icon size={rest.featured ? 20 : 17} strokeWidth={1.75} />}
                    index={i + 1}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </section>

        {/* Minimal Footer */}
        <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-5 text-xs text-mute sm:pt-6">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-mute/75">
            Digital Identity
          </span>
        </footer>
      </div>
    </main>
  );
}

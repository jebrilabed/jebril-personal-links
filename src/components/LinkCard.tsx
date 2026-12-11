"use client";

import type { PointerEvent, ReactNode } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import type { LinkItem } from "@/config/links";

export type SerializableLink = Omit<LinkItem, "icon">;

const isPlaceholder = (href: string) => href.trim() === "" || href.startsWith("[");

function getHostLabel(href: string): string | null {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function LinkCard({
  link,
  icon,
  index,
  className = "",
}: {
  link: SerializableLink;
  icon: ReactNode;
  index: number;
  className?: string;
}) {
  const { label, subtitle, href, featured, download, accent = "cyan" } = link;
  const ready = !isPlaceholder(href);
  const num = String(index).padStart(2, "0");
  const isOrange = accent === "orange";
  const host = ready ? getHostLabel(href) : null;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  if (featured) {
    const featuredClasses = `card-spotlight group relative flex h-full min-h-[11.5rem] flex-col justify-between overflow-hidden rounded-2xl border border-cyan/35 bg-card p-5 sm:p-6 transition-[transform,border-color,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-cyan/75 active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-orange ${className}`;

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-accent="cyan"
        onPointerMove={handlePointerMove}
        className={featuredClasses}
      >
        {/* Top cyan architectural rule */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan via-cyan/60 to-transparent"
        />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-medium tracking-[0.14em] text-cyan">{num}</span>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cyan/90">
              <span className="inline-block size-1.5 rounded-full bg-cyan" />
              Featured Destination
            </span>
          </div>

          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/30 bg-cyan/10 text-cyan transition-all duration-250 group-hover:border-cyan group-hover:bg-cyan group-hover:text-navy"
          >
            {icon}
          </span>
        </div>

        <div className="relative mt-6 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-paper sm:text-[1.75rem]">
              {label}
            </h2>
            <p className="mt-1 text-sm leading-snug text-mute">{subtitle}</p>
            {host && (
              <p className="mt-3 font-mono text-[0.6875rem] tracking-wide text-cyan/80 transition-colors group-hover:text-cyan">
                {host}
              </p>
            )}
          </div>

          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-paper transition-all duration-250 group-hover:border-cyan/60 group-hover:bg-cyan/10 group-hover:text-cyan"
          >
            <ArrowUpRight
              size={18}
              className="transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>

        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  const borderHover = isOrange ? "hover:border-orange/60" : "hover:border-cyan/55";
  const numColor = isOrange ? "group-hover:text-orange" : "group-hover:text-cyan";
  const iconAccent = isOrange
    ? "border-orange/20 bg-orange/10 text-orange group-hover:border-orange/50 group-hover:bg-orange group-hover:text-navy"
    : accent === "cyan"
      ? "border-white/10 bg-white/[0.04] text-paper group-hover:border-cyan/40 group-hover:bg-cyan/10 group-hover:text-cyan"
      : "border-white/10 bg-white/[0.04] text-paper group-hover:border-white/25 group-hover:bg-white/[0.08]";
  const arrowHover = isOrange ? "group-hover:text-orange" : "group-hover:text-cyan";

  const baseShell = `card-spotlight group relative flex h-full min-h-[8.25rem] flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5 ${
    ready
      ? `border-white/[0.08] bg-card/70 transition-[transform,border-color,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:bg-card ${borderHover} active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-orange`
      : "border-dashed border-white/12 bg-card/35 opacity-70"
  } ${className}`;

  const ActionIcon = download ? ArrowDownToLine : ArrowUpRight;

  const content = (
    <>
      <div className="relative flex items-start justify-between gap-2">
        <span
          aria-hidden="true"
          className={`font-mono text-lg font-medium tracking-tight text-mute/45 transition-colors duration-250 ${
            ready ? numColor : ""
          }`}
        >
          {num}
        </span>

        <span
          aria-hidden="true"
          className={`grid size-9 shrink-0 place-items-center rounded-xl border transition-all duration-250 ${
            ready ? iconAccent : "border-white/10 bg-white/[0.03] text-mute"
          }`}
        >
          {icon}
        </span>
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-display text-base font-bold tracking-[-0.02em] text-paper sm:text-[1.0625rem]">
            {label}
          </h2>
          <p className="mt-0.5 truncate text-xs leading-snug text-mute sm:text-[0.8125rem]">
            {ready ? subtitle : "PDF pending"}
          </p>
        </div>

        {ready ? (
          <ActionIcon
            aria-hidden="true"
            size={17}
            className={`shrink-0 text-mute/75 transition-[transform,color] duration-250 ${
              download
                ? "group-hover:translate-y-0.5"
                : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            } ${arrowHover}`}
          />
        ) : (
          <span className="shrink-0 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-mute">
            Soon
          </span>
        )}
      </div>
    </>
  );

  if (!ready) {
    return (
      <div aria-disabled="true" className={baseShell}>
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      download={download || undefined}
      data-accent={accent}
      onPointerMove={handlePointerMove}
      className={baseShell}
    >
      {content}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

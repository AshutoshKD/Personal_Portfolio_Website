"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, SectionLabel } from "./Reveal";
import { featured, projects, type Work } from "@/lib/data";

function Links({ work }: { work: Work }) {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
      {work.live && (
        <a
          href={work.live}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-porcelain transition-colors duration-500 hover:bg-cobalt"
        >
          Live
          <span className="transition-transform duration-500 ease-[var(--ease-silk)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      )}
      <a
        href={work.code}
        target="_blank"
        rel="noopener noreferrer"
        className="link-line pb-1 font-mono text-[11px] uppercase tracking-[0.2em]"
      >
        GitHub ↗
      </a>
    </div>
  );
}

function Feature({ work, index }: { work: (typeof featured)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const flip = index % 2 === 1;
  const [first, ...rest] = work.name.split(" ");

  return (
    <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
      <div className={`md:col-span-5 ${flip ? "md:order-2" : ""}`}>
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
            {String(index + 1).padStart(2, "0")} · {work.year}
          </p>
          <h3 className="mt-4 font-serif text-[clamp(3rem,6.5vw,6rem)] leading-[0.92] tracking-[-0.04em]">
            {first} <span className="italic text-cobalt">{rest.join(" ")}</span>
          </h3>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">{work.kind}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft">{work.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {work.chips.map((c) => (
              <li key={c} className="rounded-full border border-cobalt/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt">
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px] uppercase leading-loose tracking-[0.18em] text-mist">
            {work.stack.join("  /  ")}
          </p>
          <div className="mt-9">
            <Links work={work} />
          </div>
        </Reveal>
      </div>

      <div ref={ref} className={`md:col-span-7 ${flip ? "md:order-1" : ""}`}>
        <motion.a
          href={work.live ?? work.code}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${work.name}`}
          style={{ y }}
          className="block overflow-hidden rounded-[8px] border border-ink/80 bg-porcelain p-2 shadow-[0_40px_80px_-30px_rgba(16,18,22,0.35)] transition-transform duration-700 ease-[var(--ease-silk)] hover:scale-[1.015] md:p-3"
        >
          <div className="mb-2 flex items-center gap-1.5 px-1 md:mb-3">
            <span className="h-2 w-2 rounded-full border border-ink/40" />
            <span className="h-2 w-2 rounded-full border border-ink/40" />
            <span className="h-2 w-2 rounded-full border border-ink/40" />
          </div>
          <Image
            src={work.image}
            alt={`${work.name} interface`}
            width={work.width}
            height={work.height}
            sizes="(min-width: 768px) 56vw, 100vw"
            className="h-auto w-full rounded-[3px]"
          />
        </motion.a>
      </div>
    </div>
  );
}

export function Project() {
  return (
    <section id="work" className="bg-paper px-6 py-24 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionLabel index="03">Selected work</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-8 max-w-3xl font-serif text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.05] tracking-[-0.03em]">
            Systems I&apos;ve built end to end, from the <span className="italic text-cobalt">engine</span> to the interface.
          </h2>
        </Reveal>

        <div className="mt-20 space-y-28 md:mt-28 md:space-y-40">
          {featured.map((w, i) => (
            <Feature key={w.name} work={w} index={i} />
          ))}
        </div>

        <div className="mt-28 md:mt-40">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mist">More builds</p>
          </Reveal>
          <ul className="mt-6 border-t border-ink/80">
            {projects.map((w, i) => (
              <Reveal key={w.name} delay={i * 0.05} y={16}>
                <li className="group grid gap-x-8 gap-y-3 border-b border-line py-8 transition-colors duration-500 md:grid-cols-12 md:py-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist md:col-span-1 md:pt-3">{w.year}</p>
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-3xl leading-tight tracking-[-0.02em] transition-all duration-700 ease-[var(--ease-silk)] group-hover:translate-x-2 group-hover:text-cobalt md:text-4xl">
                      {w.name}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">{w.kind}</p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="leading-relaxed text-ink-soft">{w.description}</p>
                    <p className="mt-3 font-mono text-[10px] uppercase leading-loose tracking-[0.16em] text-mist">
                      {w.stack.join("  /  ")}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-start gap-x-6 gap-y-2 md:col-span-2 md:justify-end md:pt-3">
                    {w.live && (
                      <a href={w.live} target="_blank" rel="noopener noreferrer" className="link-line pb-1 font-mono text-[11px] uppercase tracking-[0.2em]">
                        Live ↗
                      </a>
                    )}
                    <a href={w.code} target="_blank" rel="noopener noreferrer" className="link-line pb-1 font-mono text-[11px] uppercase tracking-[0.2em]">
                      GitHub ↗
                    </a>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

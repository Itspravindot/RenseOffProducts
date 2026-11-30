"use client";

import { useRef } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { gsap, useIsomorphicLayoutEffect, useReducedMotion } from "@/lib/motion";
import { brandInfo } from "@/lib/site";
import { bulkOrderMessage, whatsappUrl } from "@/lib/whatsapp";

export function BulkOrders() {
  const root = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const bulkHref = whatsappUrl(bulkOrderMessage());

  useIsomorphicLayoutEffect(() => {
    if (reducedMotion || !root.current) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        ".bulk-reveal",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 76%", once: true },
        },
      );
    }, root);
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section
      id="bulk-orders"
      ref={root}
      data-bg="#F6F2EA"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[760px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-sage-soft/40 blur-[90px]"
      />

      <div className="container-wide relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="bulk-reveal eyebrow">{brandInfo.bulk.eyebrow}</p>
          <h2 className="bulk-reveal mt-6 font-display text-[clamp(2.5rem,5.6vw,4.4rem)] font-light leading-[1.04] tracking-[-0.02em] text-forest">
            {brandInfo.bulk.titleStart}{" "}
            <span className="italic text-forest-soft">
              {brandInfo.bulk.titleAccent}
            </span>
          </h2>
          <p className="bulk-reveal section-intro mt-6">
            {brandInfo.bulk.body}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-2 md:gap-6">
          <article className="bulk-reveal relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[32px] border border-forest/10 bg-forest p-9 text-ivory shadow-[0_30px_70px_-45px_rgba(31,64,50,0.9)] sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-ivory/10 blur-3xl"
            />
            <div className="relative">
              <p className="text-[0.66rem] font-semibold uppercase tracking-editorial text-ivory/70">
                {brandInfo.bulk.sizeEyebrow}
              </p>
              <p className="mt-10 font-display text-[clamp(6rem,16vw,10rem)] font-light leading-none tracking-[-0.06em]">
                {brandInfo.bulk.size}
              </p>
              <p className="mt-2 font-display text-2xl italic text-ivory/85">
                Cans
              </p>
            </div>
            <p className="relative mt-10 max-w-xs text-sm leading-relaxed text-ivory/70">
              {brandInfo.bulk.sizeDetail}
            </p>
          </article>

          <article className="bulk-reveal flex min-h-[330px] flex-col rounded-[32px] border border-forest/10 bg-white/55 p-9 backdrop-blur-sm sm:p-12">
            <p className="eyebrow">How It Works</p>
            <h3 className="mt-6 font-display text-3xl font-light text-forest">
              {brandInfo.bulk.processHeading}
            </h3>
            <p className="mt-4 text-sm leading-[1.9] text-muted">
              {brandInfo.bulk.processBody}
            </p>
            <ul className="mt-8 space-y-3 border-t border-forest/10 pt-7">
              {brandInfo.bulk.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm text-forest/85"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-white/70 text-forest-soft">
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="bulk-reveal mt-12 flex justify-center">
          <a
            href={bulkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {brandInfo.bulk.cta}
            <ArrowUpRight className="h-4 w-4 opacity-70" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

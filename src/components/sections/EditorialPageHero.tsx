import Image from "next/image";
import type { ReactNode } from "react";

interface EditorialPageHeroProps {
  headingId: string;
  eyebrow: string;
  title: string;
  accent: string;
  description?: string;
  image: string;
  children: ReactNode;
}

export function EditorialPageHero({
  headingId,
  eyebrow,
  title,
  accent,
  description,
  image,
  children,
}: EditorialPageHeroProps) {
  return (
    <section aria-labelledby={headingId} className="border-b border-brass/20 bg-soft-ivory py-5 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl bg-navy shadow-lux-lg md:grid-cols-2">
          <div className="flex flex-col justify-center bg-linear-to-br from-deep-blue to-navy px-6 py-9 sm:px-10 md:py-14 lg:px-14 lg:py-16">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.21em] text-champagne">
              <span aria-hidden="true" className="h-px w-7 bg-brass" />
              {eyebrow}
            </p>
            <h1
              id={headingId}
              className="mt-4 text-[clamp(2.5rem,5.4vw,5rem)] leading-[1.05] font-medium tracking-tight text-ivory"
            >
              {title} <em className="font-normal text-champagne">{accent}</em>
            </h1>
            {description && (
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/85 sm:text-base">
                {description}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              {children}
            </div>
          </div>

          <div className="relative aspect-[16/9] border-t border-brass/40 bg-deep-blue md:aspect-auto md:border-t-0 md:border-l">
            <Image
              src={image}
              alt=""
              fill
              priority
              unoptimized
              className="object-cover object-[54%_55%]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-xl border border-white/55 sm:inset-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

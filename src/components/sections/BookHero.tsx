import Image from "next/image";
import { book } from "@/content/book";
import { AccentRule } from "@/components/ui/AccentRule";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function BookHero() {
  const { hero } = book;

  return (
    <section className="bg-ivory">
      <Container className="grid items-center gap-12 py-[var(--space-hero)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="hero-enter mx-auto w-full max-w-[22rem] lg:mx-0 lg:max-w-none">
          <figure className="relative">
            <span
              aria-hidden="true"
              className="absolute -top-2.5 -left-2.5 hidden h-14 w-14 border-t border-l border-red sm:block"
            />
            <span
              aria-hidden="true"
              className="absolute -right-2.5 -bottom-2.5 hidden h-14 w-14 border-r border-b border-red sm:block"
            />
            <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-blue-deep shadow-[var(--shadow-soft)]">
              <Image
                src={hero.cover.src}
                alt={hero.cover.alt}
                fill
                preload
                sizes="(max-width: 1024px) 88vw, 420px"
                className="object-cover"
              />
            </div>
          </figure>
        </div>

        <div className="hero-enter min-w-0">
          <p className="eyebrow text-blue">{hero.releaseDate}</p>
          <AccentRule className="mt-5" />
          <h1 className="display-lg mt-6 max-w-[14ch] text-balance">{hero.title}</h1>
          <p className="mt-4 max-w-xl font-display text-2xl italic leading-snug text-ink sm:text-[1.85rem]">
            {hero.subtitle}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            {hero.tagline}
          </p>
          <p className="mt-8 text-base font-semibold tracking-[0.01em] text-ink">
            {hero.formatPrice}
          </p>
          <div className="mt-8">
            <ButtonLink href={hero.cta.href} size="lg">
              {hero.cta.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

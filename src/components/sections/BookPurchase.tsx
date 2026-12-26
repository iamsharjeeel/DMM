import Image from "next/image";
import { bookOrderConfig } from "@/config/book";
import { book } from "@/content/book";
import { buttonClassName } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function BookPurchase() {
  const { purchase } = book;
  const { product, checkoutUrl } = bookOrderConfig;

  return (
    <Section id={purchase.id} tone="mist">
      <Container width="wide">
        <Reveal>
          <SectionHeading heading={purchase.heading} align="center">
            <p>{purchase.support}</p>
          </SectionHeading>
        </Reveal>

        <Reveal delay={70}>
          <article className="mx-auto mt-12 grid w-full max-w-4xl gap-8 border border-rule bg-cream px-6 py-10 text-center sm:px-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:items-center md:gap-10 md:px-10 md:text-left lg:px-12">
            <Image
              src="/images/book/transformation-transparent.png"
              alt="Transformation paperback by Donald Mayes"
              width={400}
              height={400}
              sizes="(min-width: 768px) 288px, 224px"
              className="mx-auto h-auto w-56 object-contain md:w-full md:max-w-72"
            />
            <div className="min-w-0">
              <h3 className="text-lg font-semibold tracking-[0.01em] text-ink">
                {product.title}
              </h3>
              <p className="mt-4 font-display text-[2.75rem] leading-none text-ink">
                {product.priceLabel}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                {product.description}
              </p>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName({
                  variant: "primary",
                  size: "lg",
                  className: "mt-8 w-full",
                })}
              >
                {purchase.ctaLabel}
              </a>
            </div>
          </article>
        </Reveal>
      </Container>
    </Section>
  );
}

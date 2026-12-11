import { bookOrderConfig } from "@/config/book";
import { book } from "@/content/book";
import { buttonClassName } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

export function BookPurchase() {
  const { purchase } = book;
  const { product, checkoutUrl } = bookOrderConfig;
  const hasCheckout = Boolean(checkoutUrl && /^https?:\/\//i.test(checkoutUrl));

  return (
    <Section id={purchase.id} tone="mist">
      <Container width="narrow">
        <Reveal>
          <SectionHeading heading={purchase.heading} align="center">
            <p>{purchase.support}</p>
          </SectionHeading>
        </Reveal>

        <Reveal delay={70}>
          <article className="mx-auto mt-12 max-w-md border border-rule bg-cream px-6 py-10 text-center sm:px-8">
            <h3 className="text-lg font-semibold tracking-[0.01em] text-ink">
              {product.title}
            </h3>
            <p className="mt-4 font-display text-[2.75rem] leading-none text-ink">
              {product.priceLabel}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              {product.description}
            </p>
            {hasCheckout && checkoutUrl ? (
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
            ) : (
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Book Order — Transformation")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName({
                  variant: "secondary",
                  size: "lg",
                  className: "mt-8 w-full",
                })}
              >
                Email to order
              </a>
            )}
          </article>
        </Reveal>
      </Container>
    </Section>
  );
}

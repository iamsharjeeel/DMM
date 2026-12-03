import { bookOrderConfig } from "@/config/book";
import { book } from "@/content/book";
import { buttonClassName } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function BookPurchase() {
  const { purchase } = book;

  return (
    <Section id={purchase.id} tone="mist">
      <Container>
        <Reveal>
          <SectionHeading heading={purchase.heading} align="center">
            <p>{purchase.support}</p>
          </SectionHeading>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {bookOrderConfig.options.map((option, index) => (
            <Reveal key={option.id} delay={index * 70}>
              <li className="h-full">
                <article className="flex h-full flex-col border border-rule bg-cream px-6 py-8 sm:px-7">
                  <h3 className="text-lg font-semibold tracking-[0.01em] text-ink">
                    {option.title}
                  </h3>
                  <p className="mt-4 font-display text-[2.35rem] leading-none text-ink">
                    {option.priceLabel}
                  </p>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-ink-soft">
                    {option.description}
                  </p>
                  <a
                    href={option.checkoutUrl}
                    className={buttonClassName({
                      variant: "primary",
                      size: "lg",
                      className: "mt-8 w-full",
                    })}
                    {...(option.checkoutUrl.startsWith("http")
                      ? {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                  >
                    {purchase.ctaLabel}
                  </a>
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

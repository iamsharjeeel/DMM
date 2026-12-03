import { book } from "@/content/book";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function BookTakeaways() {
  const { takeaways } = book;

  return (
    <Section tone="cream">
      <Container>
        <Reveal>
          <SectionHeading heading={takeaways.heading} align="center" />
        </Reveal>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {takeaways.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <li>
                <article className="h-full border-t border-rule pt-6">
                  <h3 className="font-display text-[1.65rem] leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

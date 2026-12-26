import { book } from "@/content/book";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function BookAbout() {
  const { about } = book;

  return (
    <Section tone="cream">
      <Container width="narrow">
        <Reveal>
          <SectionHeading heading={about.heading} align="center">
            <div className="space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </SectionHeading>
        </Reveal>
      </Container>
    </Section>
  );
}

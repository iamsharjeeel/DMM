import { book } from "@/content/book";
import { AccentRule } from "@/components/ui/AccentRule";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function BookMessage() {
  const { message } = book;

  return (
    <Section tone="ivory">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <div className="relative aspect-video overflow-hidden bg-blue-deep">
            {message.embedUrl ? (
              <iframe
                src={message.embedUrl}
                title={message.heading}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/45"
                >
                  <span className="ml-1 border-y-[8px] border-l-[14px] border-y-transparent border-l-cream" />
                </span>
                <p className="eyebrow text-cream/70">{message.videoLabel}</p>
                <p className="max-w-sm text-sm leading-relaxed text-cream/65">
                  {message.videoNote}
                </p>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="max-w-xl">
            <p className="eyebrow text-blue">{message.eyebrow}</p>
            <AccentRule className="mt-5" />
            <h2 className="display-md mt-6 text-balance">{message.heading}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              {message.body}
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

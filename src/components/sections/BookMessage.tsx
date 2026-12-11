import { book } from "@/content/book";
import { AccentRule } from "@/components/ui/AccentRule";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function BookMessage() {
  const { message } = book;

  return (
    <Section tone="ivory">
      <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <Reveal>
          <div className="mx-auto w-full max-w-[18rem] lg:mx-0 lg:max-w-none">
            <div className="rounded-2xl bg-[linear-gradient(145deg,var(--brand-blue)_0%,var(--brand-blue-deep)_42%,var(--brand-red)_100%)] p-[2.5px] shadow-[0_22px_50px_color-mix(in_srgb,var(--brand-blue)_16%,transparent)]">
              <div className="rounded-[0.9rem] bg-cream p-1.5 sm:p-2">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[0.7rem] bg-blue-deep ring-1 ring-inset ring-blue/20">
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                    poster={message.video.poster}
                    aria-label={message.heading}
                  >
                    <source src={message.video.src} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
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

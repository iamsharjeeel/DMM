import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { AccentRule } from "@/components/ui/AccentRule";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Thank You for Your Order",
  description:
    "Thank you for ordering Transformation by Pastor Donald Mayes.",
  robots: {
    index: false,
    follow: false,
  },
};

const nextSteps = [
  "A payment receipt has been sent to your email.",
  "Your copy of Transformation will be prepared and shipped directly by Donald Mayes Ministries.",
];

export default function BookThankYouPage() {
  return (
    <main id="main">
      <section className="bg-ivory">
        <Container width="narrow" className="py-[var(--space-section)]">
          <div className="border border-rule bg-cream px-6 py-12 shadow-[0_20px_60px_color-mix(in_srgb,var(--brand-blue)_8%,transparent)] sm:px-12 sm:py-16">
            <p className="eyebrow text-blue">Donald Mayes Ministries</p>
            <AccentRule className="mt-5" />
            <h1 className="display-lg mt-7 text-balance">
              Thank You for Your Order
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Thank you for ordering <em>Transformation</em> by Pastor Donald
              Mayes. We appreciate your support and pray this story of
              reconciliation and restoration encourages you.
            </p>

            <div className="mt-10 border-l-2 border-red pl-5">
              <h2 className="font-display text-2xl text-ink">
                What happens next
              </h2>
              <ol className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
                {nextSteps.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="font-semibold text-red">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
                <li className="flex gap-4">
                  <span className="font-semibold text-red">3.</span>
                  <span>
                    Questions about your order or shipping? Contact the
                    ministry at{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-semibold text-blue underline decoration-blue/40 underline-offset-4 hover:decoration-blue"
                    >
                      {site.email}
                    </a>{" "}
                    or{" "}
                    <a
                      href={site.phoneHref}
                      className="font-semibold text-blue underline decoration-blue/40 underline-offset-4 hover:decoration-blue"
                    >
                      {site.phone}
                    </a>
                    .
                  </span>
                </li>
              </ol>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.routes.home} size="lg">
                Return Home
              </ButtonLink>
              <ButtonLink
                href={site.routes.episodes}
                variant="secondary"
                size="lg"
              >
                Watch &amp; Listen
              </ButtonLink>
              <Link
                href={site.routes.book}
                className="inline-flex min-h-12 items-center justify-center px-4 text-sm font-semibold text-blue transition-colors hover:text-red"
              >
                Back to the Book
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { bookOrderConfig } from "@/config/book";
import { site } from "@/config/site";

export function HomeBookBanner() {
  return (
    <section
      aria-label="Featured book"
      className="border-y border-rule bg-mist/65"
    >
      <Container className="flex flex-col items-start justify-between gap-3 py-4 sm:flex-row sm:items-center sm:gap-6 sm:py-3">
        <div className="min-w-0">
          <p className="eyebrow text-blue">From Pastor Donald Mayes</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft sm:text-[0.9375rem]">
            <span className="font-semibold text-ink">
              <em>Transformation</em>
            </span>
            <span aria-hidden="true"> · </span>
            A Memoir of Reconciliation &amp; Restoration
            <span aria-hidden="true"> · </span>
            {bookOrderConfig.product.priceLabel}
          </p>
        </div>
        <Link
          href={site.routes.book}
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue transition-colors hover:text-red"
        >
          Discover the Book
          <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  );
}

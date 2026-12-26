import { BookAbout } from "@/components/sections/BookAbout";
import { BookHero } from "@/components/sections/BookHero";
import { BookMessage } from "@/components/sections/BookMessage";
import { BookPurchase } from "@/components/sections/BookPurchase";
import { BookTakeaways } from "@/components/sections/BookTakeaways";
import { site } from "@/config/site";
import { book } from "@/content/book";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: book.seo.title,
  description: book.seo.description,
  path: site.routes.book,
});

export default function BookPage() {
  return (
    <main id="main">
      <BookHero />
      <BookAbout />
      <BookMessage />
      <BookTakeaways />
      <BookPurchase />
    </main>
  );
}

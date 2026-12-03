import { bookOrderConfig } from "@/config/book";
import { site } from "@/config/site";

export const book = {
  seo: {
    title: "Transformation",
    description:
      "Order Transformation: A Memoir of Reconciliation & Restoration by Donald Mayes—a warm Christian memoir of grace, reconciliation, and restoration.",
  },
  hero: {
    releaseDate: bookOrderConfig.releaseDate,
    title: "Transformation",
    subtitle: "A Memoir of Reconciliation & Restoration",
    tagline: "Grace met him where he was—and opened a way forward.",
    formatPrice: `Paperback | ${bookOrderConfig.options[0].priceLabel}`,
    cta: {
      href: "#purchase",
      label: "Order your copy",
    },
    cover: {
      src: bookOrderConfig.coverImage,
      alt: "Cover of Transformation: A Memoir of Reconciliation & Restoration by Donald Mayes",
    },
  },
  about: {
    heading: "More than a book. A way of life.",
    paragraphs: [
      "Transformation is a memoir of reconciliation, restoration, and the quiet power of grace. With pastoral warmth and honesty, Pastor Mayes invites readers into a story shaped by faith—where God meets people where they are and opens a way forward.",
      "Written for anyone who longs to love people well, this book points toward practical biblical living: healing what has been broken, restoring what has been lost, and walking in hope with Christ at the center.",
    ],
  },
  message: {
    eyebrow: "A word from Pastor Mayes",
    heading: "The heart behind the book",
    body: "Before you order, hear a short word from Pastor Mayes about why this memoir matters—and how grace still meets us where we are.",
    videoLabel: "Video message coming soon",
    videoNote:
      "This placeholder is ready for a YouTube or Vimeo embed. Replace it when the message is available.",
    // TODO: Replace null with a YouTube or Vimeo embed URL when ready.
    embedUrl: null as string | null,
  },
  takeaways: {
    heading: "What readers will learn",
    items: [
      {
        title: "Faith in action",
        body: "How living faith shapes everyday choices, relationships, and the way we treat people.",
      },
      {
        title: "Reconciliation in relationships",
        body: "A hopeful path toward healing division, extending forgiveness, and rebuilding trust.",
      },
      {
        title: "Restoration and hope",
        body: "Encouragement for seasons of loss—and the God who restores what feels beyond repair.",
      },
      {
        title: "Grace that opens a way",
        body: "The quiet assurance that grace meets us where we are and leads us forward.",
      },
    ],
  },
  purchase: {
    id: "purchase",
    heading: "Get your copy",
    support: `Shipping is handled at checkout. Questions? Email ${site.email}.`,
    ctaLabel: "Order now",
  },
} as const;

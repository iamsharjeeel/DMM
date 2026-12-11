import { bookOrderConfig } from "@/config/book";
import { site } from "@/config/site";

export const book = {
  seo: {
    title: "Transformation",
    description:
      "Order Transformation: A Memoir of Reconciliation & Restoration by Donald Mayes—a warm Christian memoir of grace, reconciliation, and restoration.",
  },
  hero: {
    title: "Transformation",
    subtitle: "A Memoir of Reconciliation & Restoration",
    tagline: "Grace met him where he was—and opened a way forward.",
    formatPrice: `Paperback | ${bookOrderConfig.product.priceLabel}`,
    cta: {
      href: "#purchase",
      label: "Get your copy",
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
    body: "Hear a short welcome from Pastor Mayes about why this memoir matters—and how grace still meets us where we are.",
    video: bookOrderConfig.video,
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
    support: `One paperback copy of Transformation. Questions? Email ${site.email}.`,
    ctaLabel: "Order now",
  },
} as const;

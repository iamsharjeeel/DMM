export const bookOrderConfig = {
  coverImage: "/images/book/transformation-cover.jpg",
  video: {
    src: "/videos/book/pastor-welcome.mp4",
    poster: "/images/book/pastor-welcome-poster.jpg",
  },
  product: {
    id: "paperback",
    title: "Paperback",
    priceLabel: "$19.59",
    description: "One personal copy to read, underline, and share.",
  },
  // TODO: Set to the Stripe payment link when ready. Leave null for a live-ready page with no checkout CTA.
  checkoutUrl: null as string | null,
} as const;

export type BookProduct = typeof bookOrderConfig.product;

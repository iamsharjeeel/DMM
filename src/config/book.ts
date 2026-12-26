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
  checkoutUrl:
    "https://links.donaldmayesministries.com/payment-link/6b2f9f10a17ab0498e05949f",
} as const;

export type BookProduct = typeof bookOrderConfig.product;

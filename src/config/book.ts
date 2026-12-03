// TODO: Replace placeholder checkout URLs, prices, and releaseDate with final HighLevel values before launch.
export const bookOrderConfig = {
  releaseDate: "Coming soon",
  coverImage: "/images/book/transformation-cover.jpg",
  options: [
    {
      id: "paperback",
      title: "Paperback",
      priceLabel: "$19.99",
      description: "One personal copy to read, underline, and share.",
      checkoutUrl: "#",
    },
    {
      id: "signed",
      title: "Signed edition",
      priceLabel: "$29.99",
      description: "A paperback signed by Pastor Mayes.",
      checkoutUrl: "#",
    },
    {
      id: "church-bundle",
      title: "Church bundle",
      priceLabel: "$149.99",
      description: "Ten copies for your group, class, or church family.",
      checkoutUrl: "#",
    },
  ],
} as const;

export type BookOrderOption = (typeof bookOrderConfig.options)[number];

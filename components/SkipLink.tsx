/** id of the layout's <main>, the target of the skip link. */
export const MAIN_ID = "main";

/** First tab stop on every page: lets keyboard users skip the header and nav. */
export const SkipLink = () => (
  <a
    href={`#${MAIN_ID}`}
    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-110 btn-pixel btn-pixel--small">
    Skip to content
  </a>
);

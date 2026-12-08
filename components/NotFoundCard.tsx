import Link from "next/link";

/**
 * 404 message in the same pixel style as the "Game over" error page.
 * Plain next/link (no page transition): the global 404 renders outside the site providers.
 */
const NotFoundCard = () => (
  <div className="pixel-card p-8 max-w-lg w-full flex flex-col items-center gap-6 text-center">
    <h1 className="font-press-start-2p text-4xl text-secondary">404</h1>
    <p className="font-press-start-2p text-sm uppercase text-primary">Level not found</p>
    <p className="text-on-surface-variant">
      This page doesn&apos;t exist or has moved. Head back to the start.
    </p>
    <div className="flex flex-wrap justify-center gap-5">
      <Link href="/" className="btn-pixel">
        Home
      </Link>
      <Link href="/projects" className="btn-pixel btn-pixel--outline">
        Projects
      </Link>
    </div>
  </div>
);

export { NotFoundCard };

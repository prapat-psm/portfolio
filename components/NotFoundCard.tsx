import Link from "next/link";
import { StatusCard } from "./StatusCard";

/**
 * 404 message in the same pixel style as the "Game over" error page.
 * Plain next/link (no page transition): the global 404 renders outside the site providers.
 */
const NotFoundCard = () => (
  <StatusCard
    status={404}
    actions={
      <>
        <Link href="/" className="btn-pixel">
          Home
        </Link>
        <Link href="/projects" className="btn-pixel btn-pixel--outline">
          Projects
        </Link>
      </>
    }
  />
);

export { NotFoundCard };

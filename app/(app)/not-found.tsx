import type { Metadata } from "next";
import { NotFoundCard } from "@/components/NotFoundCard";

// The layout's title template adds " | Prapat's Portfolio"
export const metadata: Metadata = {
  title: "404 - Page not found",
};

/** Shown when a page calls notFound(); keeps the site header and footer. */
export default function NotFound() {
  return (
    <section className="c-section flex-1 flex items-center justify-center">
      <div className="c-container flex justify-center">
        <NotFoundCard />
      </div>
    </section>
  );
}

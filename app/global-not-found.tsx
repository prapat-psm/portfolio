import "./(app)/globals.css";
import type { Metadata } from "next";
import { NotFoundCard } from "@/components/NotFoundCard";
import { fontVariables } from "@/libs/fonts";

export const metadata: Metadata = {
  title: "404 - Page not found | Prapat's Portfolio",
  description: "The page you are looking for does not exist.",
  robots: { index: false },
};

/** 404 for any URL that matches no route. Renders its own document (no site layout). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface text-on-background">
        <main className="c-section flex-1 flex items-center justify-center">
          <div className="c-container flex justify-center">
            <NotFoundCard />
          </div>
        </main>
      </body>
    </html>
  );
}

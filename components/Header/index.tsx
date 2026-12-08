import { Brand } from "./Brand";
import { Navigation } from "./Navigation";
import { MobileNav } from "./MobileNav";
import { FontToggle } from "./FontToggle";

const Header = () => {
  return (
    <header className="sticky top-0 inset-x-0 z-50 glass h-22 font-silkscreen">
      <div className="c-container flex items-center h-full relative">
        <div className="absolute top-[calc(50%-0.25rem)] left-[calc(50%-0.25rem)] -translate-x-1/2 -translate-y-1/2">
          <Brand />
        </div>
        <FontToggle />
        <div className="ml-auto xl:hidden">
          <MobileNav />
        </div>
        <div className="ml-auto max-xl:hidden">
          <Navigation />
        </div>
      </div>
    </header>
  );
};

export { Header };

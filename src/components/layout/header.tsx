import Link from "next/link";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { AnnouncementBar } from "./announcement-bar";
import { HeaderActions } from "./header-actions";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { SearchBar } from "./search-bar";

export function Header() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
        <div className="container-page flex h-16 items-center gap-4 lg:h-20 lg:gap-8">
          <MobileMenu />
          <Logo />
          <SearchBar className="hidden max-w-xl flex-1 md:block" />
          <div className="ml-auto">
            <HeaderActions />
          </div>
        </div>

        <nav aria-label="Main" className="hidden border-t border-line lg:block">
          <ul className="container-page flex h-12 items-center gap-8 text-sm font-medium">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors hover:text-brand-600",
                    item.highlight ? "font-semibold text-brand-600" : "text-ink-muted",
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-page pb-3 md:hidden">
          <SearchBar />
        </div>
      </header>
    </>
  );
}

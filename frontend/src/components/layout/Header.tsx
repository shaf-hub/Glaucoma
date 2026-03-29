import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Eye, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/constants/config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setMobileOpen(false)}>
          <div className="flex size-9 items-center justify-center rounded-lg bg-clinical-teal text-white">
            <Eye className="size-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold text-navy">
              Glaucoma<span className="text-clinical-teal">Screen</span>
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-wide text-muted-foreground sm:block">
              AI-Assisted Screening
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                pathname === link.path
                  ? "bg-clinical-teal/10 text-clinical-teal"
                  : "text-navy-light hover:bg-muted hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/screen">
            <Button className="ml-3 bg-clinical-teal hover:bg-clinical-teal-dark font-display text-sm font-semibold">
              Start Screening
            </Button>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="flex size-10 items-center justify-center rounded-lg md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="animate-slide-down border-t border-border bg-white px-4 pb-4 pt-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                pathname === link.path
                  ? "bg-clinical-teal/10 text-clinical-teal"
                  : "text-navy-light hover:bg-muted"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/screen" onClick={() => setMobileOpen(false)}>
            <Button className="mt-2 w-full bg-clinical-teal hover:bg-clinical-teal-dark font-display text-sm font-semibold">
              Start Screening
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}

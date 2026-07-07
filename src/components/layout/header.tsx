import * as React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import logoMark from "../../../Photo for siddiqui/299228359_569802088204930_3811220702113332673_n.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/machinery", label: "Machinery" },
  { href: "/quality", label: "Quality" },
  { href: "/about", label: "About" },
  { href: "/customers", label: "Customers" },
];

export function Header() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on navigate
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 border-b ${
        scrolled
          ? "py-1 border-gray-200 shadow-sm"
          : "py-2 md:py-3 border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <img
              src={logoMark}
              alt="Siddiqui Fashion Marks logo"
              className="h-7 w-7 md:h-9 md:w-9 object-contain shrink-0 transition-all duration-300"
            />
            <span className="font-bold text-base md:text-xl tracking-tight text-foreground group-hover:text-primary transition-colors leading-none">
              Siddiqui Fashion Marks
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Nav Toggle */}
          <button
            className="lg:hidden p-2 -mr-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b shadow-lg border-gray-100 flex flex-col max-h-[calc(100vh-50px)] overflow-y-auto">
          <div className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-medium p-2 transition-colors rounded hover:bg-gray-50 ${
                  location === link.href
                    ? "text-primary bg-gray-50"
                    : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

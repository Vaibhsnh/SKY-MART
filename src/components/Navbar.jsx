
import { useState } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router";

const navLinks = [
  { name: "Men", path: "/trendora/men" },
  { name: "Women", path: "/trendora/women" },
  { name: "Collections", path: "/trendora/collections" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    `relative text-sm transition-colors duration-300
    hover:text-white
    ${isActive ? "text-white" : "text-white/65"}`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#090909]">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-xl font-semibold tracking-[0.3em] text-white"
        >
          TRENDORA
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={navLinkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-6 text-white md:flex">

          <Link
            to="/search"
            aria-label="Search"
            className="transition-opacity hover:opacity-60"
          >
            <Search size={20} strokeWidth={1.5} />
          </Link>

          <Link
            to="/trendora/myaccount"
            aria-label="Account"
            className="transition-opacity hover:opacity-60"
          >
            <UserRound size={20} strokeWidth={1.5} />
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative transition-opacity hover:opacity-60"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />

            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[9px] font-medium text-black">
              0
            </span>
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-5 text-white md:hidden">

          <Link to="/cart" aria-label="Shopping cart">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X size={22} strokeWidth={1.5} />
            ) : (
              <Menu size={22} strokeWidth={1.5} />
            )}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#090909] transition-all duration-300 md:hidden ${
          isMenuOpen
            ? "max-h-80 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-5">

          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `border-b border-white/10 py-4 text-sm tracking-wide transition-colors ${
                  isActive ? "text-white" : "text-white/60"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="flex items-center gap-7 pt-5 text-white/70">

            <Link
              to="/search"
              aria-label="Search"
              onClick={() => setIsMenuOpen(false)}
            >
              <Search size={20} />
            </Link>

            <Link
              to="/trendora/myaccount"
              aria-label="Account"
              onClick={() => setIsMenuOpen(false)}
            >
              <UserRound size={20} />
            </Link>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

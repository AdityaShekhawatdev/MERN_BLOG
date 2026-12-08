import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full bg-neutral-950/85 backdrop-blur-md border-b border-neutral-800/80 text-neutral-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="/"
          className="group flex items-center gap-2.5 text-white font-semibold tracking-tight text-lg"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-white transition-transform duration-300 group-hover:scale-125" />
          <span>BlogStudio</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-neutral-400">
          <a
            href="/"
            className="hover:text-white transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="/create"
            className="hover:text-white transition-colors duration-200"
          >
            Write
          </a>
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/login"
            className="px-4 py-2 rounded-lg text-sm text-neutral-300 hover:text-white hover:bg-neutral-900 transition-all duration-200"
          >
            Login
          </a>
          <a
            href="/signup"
            className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-neutral-950 hover:bg-neutral-200 active:scale-[0.98] transition-all duration-200"
          >
            Sign up
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="md:hidden h-9 w-9 rounded-lg border border-neutral-800 bg-neutral-900/70 flex flex-col items-center justify-center gap-1.5 text-neutral-300 hover:text-white hover:border-neutral-700 transition cursor-pointer"
        >
          <span
            className={`h-0.5 w-4 bg-current transition-transform duration-200 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`h-0.5 w-4 bg-current transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-0.5 w-4 bg-current transition-transform duration-200 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Dropdown Panel */}
      {menuOpen && (
        <div className="md:hidden border-t border-neutral-800/80 bg-neutral-950 px-4 py-4 flex flex-col gap-3 text-sm animate-[fadeUp_0.2s_ease-out_forwards]">
          <a
            href="/"
            className="py-1.5 text-neutral-300 hover:text-white transition"
          >
            Home
          </a>
          <a
            href="/create"
            className="py-1.5 text-neutral-300 hover:text-white transition"
          >
            Write
          </a>
          <div className="pt-2 border-t border-neutral-800/80 flex items-center gap-3">
            <a
              href="/login"
              className="flex-1 text-center py-2 rounded-lg border border-neutral-800 text-neutral-200 hover:bg-neutral-900 transition"
            >
              Login
            </a>
            <a
              href="/signup"
              className="flex-1 text-center py-2 rounded-lg bg-white text-neutral-950 font-medium hover:bg-neutral-200 transition"
            >
              Sign up
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

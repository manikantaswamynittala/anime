import React, { useState } from "react";
import { ShoppingBag, Search, LayoutGrid, X } from "lucide-react";

export default function Navbar({
  cartCount,
  onOpenCart,
  searchQuery,
  setSearchQuery,
  activeNav,
  setActiveNav,
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = ["HOME", "PAGES", "PORTFOLIO", "BLOG", "SHOP"];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-[1600px] mx-auto px-8 md:px-14 h-28 flex items-center justify-between">
        {/* OTAKU Bold Condensed Logo */}
        <a
          href="#top"
          onClick={() => setActiveNav("HOME")}
          className="font-display text-[48px] md:text-[56px] tracking-wider text-[#141414] leading-none select-none"
        >
          OTAKU
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-12">
          {navItems.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`relative font-display text-[22px] tracking-wider transition-colors pb-1.5 ${
                  isActive
                    ? "text-[#141414] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[3px] after:bg-[#141414]"
                    : "text-[#141414]/80 hover:text-[#B91C22]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Icons (Bag with Cyan Badge, Search, 9-dot Menu) */}
        <div className="flex items-center gap-8">
          {searchOpen ? (
            <div className="flex items-center border-b-2 border-[#141414] pb-1.5">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search manga..."
                autoFocus
                className="text-base outline-none w-44 sm:w-60 bg-transparent"
              />
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSearchOpen(false);
                }}
                aria-label="Close search"
              >
                <X className="w-5 h-5 text-gray-500 hover:text-black" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="text-[#141414] hover:text-[#B91C22] transition-colors"
            >
              <Search className="w-6 h-6 stroke-[2]" />
            </button>
          )}

          <button
            onClick={onOpenCart}
            aria-label="Shopping Bag"
            className="relative text-[#141414] hover:text-[#B91C22] transition-colors"
          >
            <ShoppingBag className="w-6 h-6 stroke-[2]" />
            <span className="absolute -bottom-2 -right-2.5 w-5 h-5 rounded-full bg-[#6CD4FF] text-[#141414] text-xs font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <button
            aria-label="Grid Menu"
            className="text-[#141414] hover:text-[#B91C22] transition-colors hidden sm:block"
          >
            <LayoutGrid className="w-6 h-6 stroke-[2]" />
          </button>
        </div>
      </div>
    </header>
  );
}

import React, { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import CategoryGrid from "./components/CategoryGrid";
import MangaProductGrid from "./components/MangaProductGrid";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { MANGA_PRODUCTS } from "./data/mangaData";

export default function App() {
  const [activeNav, setActiveNav] = useState("HOME");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([2]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return MANGA_PRODUCTS.filter((item) => {
      const matchesCat =
        selectedCategory === "ALL" || item.category === selectedCategory;
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleToggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleRemoveCartItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const scrollToShop = () => {
    document
      .getElementById("manga-shop")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Navbar
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      <main className="flex-1">
        <HeroBanner onShopClick={scrollToShop} />

        <CategoryGrid
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <MangaProductGrid
          products={filteredProducts}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          selectedCategory={selectedCategory}
          onResetFilter={() => {
            setSelectedCategory("ALL");
            setSearchQuery("");
          }}
        />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveCartItem}
      />
    </div>
  );
}

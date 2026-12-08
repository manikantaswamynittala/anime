import React from "react";
import { Heart, ShoppingBag, Star, ArrowRight } from "lucide-react";

export default function MangaProductGrid({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  selectedCategory,
  onResetFilter,
}) {
  return (
    <section
      id="manga-shop"
      className="max-w-[1600px] mx-auto px-8 md:px-14 pt-8 pb-28"
    >
      {/* Active Filter Pill (if genre selected) */}
      {selectedCategory !== "ALL" && (
        <div className="flex items-center justify-between bg-[#F7F7F7] px-6 py-4 mb-10">
          <span className="font-display tracking-wider text-lg">
            FILTERED BY GENRE:{" "}
            <strong className="text-[#B91C22]">{selectedCategory}</strong>
          </span>
          <button
            onClick={onResetFilter}
            className="text-sm font-semibold uppercase underline hover:text-[#B91C22]"
          >
            Show All Manga
          </button>
        </div>
      )}

      {/* 5-Column Storefront Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {products.map((item) => {
          const isLiked = wishlist.includes(item.id);

          return (
            <div
              key={item.id}
              className="group relative bg-white p-4 transition-all duration-200 hover:bg-[#F5F5F7] hover:shadow-lg"
            >
              {/* Cover Image Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 mb-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Top-Left Discount Badge (e.g., -17%) */}
                {item.discount && (
                  <span className="absolute top-3.5 left-3.5 bg-[#141414] text-white font-display text-sm tracking-wider px-3 py-1.5">
                    {item.discount}
                  </span>
                )}

                {/* Top-Right Wishlist Heart Circle */}
                <button
                  onClick={() => onToggleWishlist(item.id)}
                  aria-label="Add to wishlist"
                  className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-md transition-transform hover:scale-110"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isLiked
                        ? "fill-[#B91C22] text-[#B91C22]"
                        : "text-[#141414]"
                    }`}
                  />
                </button>
              </div>

              {/* Manga Title */}
              <h3 className="font-display text-2xl tracking-wide text-[#141414] uppercase truncate">
                {item.title}
              </h3>

              {/* Price & Star Rating Row */}
              <div className="flex items-center justify-between mt-1.5 mb-4">
                <div className="text-base font-medium text-gray-500">
                  {item.oldPrice && (
                    <span className="line-through text-gray-400 mr-2">
                      {item.oldPrice}
                    </span>
                  )}
                  <span>{item.priceText}</span>
                </div>

                {item.rating > 0 && (
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < item.rating
                            ? "fill-[#F7B519] text-[#F7B519]"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Hover "SELECT OPTIONS" Dark Action Bar */}
              <button
                onClick={() => onAddToCart(item)}
                className="w-full bg-[#1C1C24] hover:bg-[#B91C22] text-white font-display text-base tracking-[0.14em] py-3.5 flex items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>SELECT OPTIONS</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Centered Red "VIEW ALL MANGA ->" CTA Button */}
      <div className="mt-16 text-center">
        <button
          onClick={onResetFilter}
          className="inline-flex items-center gap-4 bg-[#B91C22] hover:bg-[#99151B] text-white font-display text-xl tracking-[0.14em] px-11 py-5 transition-colors"
        >
          <span>VIEW ALL MANGA</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}

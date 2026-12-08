import React from "react";
import { ArrowRight } from "lucide-react";
import { MANGA_CATEGORIES } from "../data/mangaData";

export default function CategoryGrid({ selectedCategory, onSelectCategory }) {
  return (
    <section className="max-w-[1600px] mx-auto px-8 md:px-14 pt-28 pb-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="font-display text-lg tracking-[0.18em] text-[#141414] uppercase mb-3">
          BESTSELLING MANGA
        </p>
        <h2 className="font-display text-5xl sm:text-6xl md:text-[68px] text-[#141414] leading-[1.02] tracking-wide uppercase">
          DISCOVER ALL THE BEST MANGA SERIES AT GREAT PRICES
        </h2>
      </div>

      {/* 4-Column Square Genre Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {MANGA_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.title;
          return (
            <div
              key={cat.id}
              onClick={() =>
                onSelectCategory(isSelected ? "ALL" : cat.title)
              }
              className={`group relative aspect-square overflow-hidden cursor-pointer bg-gray-100 ${
                isSelected ? "ring-4 ring-[#B91C22]" : ""
              }`}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${cat.filter}`}
              />

              {/* Subtle bottom gradient for crisp white label readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

              {/* Bottom-Left Genre Title & Hover "SHOP NOW ->" */}
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="font-display text-3xl md:text-4xl tracking-wider uppercase">
                  {cat.title}
                </h3>
                <div className="flex items-center gap-2.5 mt-1.5 text-sm font-display tracking-[0.16em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span>SHOP NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

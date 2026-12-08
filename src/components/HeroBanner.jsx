// import React from "react";
// import { ArrowRight } from "lucide-react";

// export default function HeroBanner({ onShopClick }) {
//   return (
//     <section className="relative w-full h-[660px] md:h-[780px] comic-sunburst overflow-hidden border-y-[4px] border-[#141414] select-none">
//       {/* Top-Left Blue Halftone Comic Panel */}
//       <div
//         className="absolute -top-6 -left-6 w-[38%] h-[44%] halftone-blue border-b-[5px] border-r-[5px] border-[#141414] -rotate-6 origin-top-left"
//         aria-hidden="true"
//       />

//       {/* Bottom-Right Purple Diagonal Comic Panel */}
//       <div
//         className="hidden sm:block absolute -bottom-14 -right-8 w-[36%] h-[38%] bg-[#6E358B] border-t-[5px] border-l-[5px] border-[#141414] -rotate-12 origin-bottom-right"
//         aria-hidden="true"
//       />

//       {/* Comic Speech Bubble: HI (Pink Cloud) */}
//       <div className="hidden sm:flex items-center justify-center absolute top-10 left-[21%] w-36 h-32 rounded-full bg-[#F48FB1] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-12">
//         <span className="font-comic text-5xl text-[#B91C22] comic-text-outline tracking-wider">
//           Hi
//         </span>
//       </div>

//       {/* Comic Speech Bubble: BOOM! (Teal Box) */}
//       <div className="hidden md:flex items-center justify-center absolute top-[54%] left-[4%] px-7 py-3.5 bg-[#7AC5B4] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-12">
//         <span className="font-comic text-4xl text-[#7E3AF2] comic-text-outline tracking-wide">
//           Boom!
//         </span>
//       </div>

//       {/* Comic Speech Bubble: HALLO (Bottom Left) */}
//       <div className="hidden lg:flex items-center justify-center absolute bottom-7 left-[14%] px-8 py-4 rounded-3xl bg-[#8CE0FF] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-[25deg]">
//         <span className="font-comic text-4xl text-[#F06292] comic-text-outline tracking-wider">
//           Hallo
//         </span>
//       </div>

//       {/* Comic Burst: BANG!! (Top Right) */}
//       <div className="hidden sm:flex items-center justify-center absolute top-14 right-[19%] px-8 py-5 bg-[#E040FB] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] rotate-12">
//         <span className="font-comic text-4xl text-white comic-text-outline tracking-wider">
//           BANG!!
//         </span>
//       </div>

//       {/* Comic Halftone Bubble: YEAH! (Far Right) */}
//       <div className="hidden md:flex items-center justify-center absolute top-[43%] right-[3%] px-7 py-4 halftone-cyan border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] rotate-6">
//         <span className="font-comic text-4xl text-[#FFE600] comic-text-outline tracking-wider">
//           Yeah!
//         </span>
//       </div>

//       {/* Comic Burst: POW! (Bottom Right) */}
//       <div className="hidden sm:flex items-center justify-center absolute bottom-8 right-[23%] px-7 py-3 bg-[#FFF176] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-6">
//         <span className="font-comic text-4xl text-[#4CAF50] comic-text-outline tracking-wider">
//           Pow!
//         </span>
//       </div>

//       {/* Center Editorial Hero Headline & CTA */}
//       <div className="relative z-10 h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center">
//         <p className="font-display text-white text-2xl md:text-3xl tracking-[0.14em] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] mb-3">
//           NEW SUMMER COLLECTION 20% SALE!
//         </p>

//         <h1 className="font-display text-white text-7xl sm:text-8xl md:text-[116px] leading-[0.94] tracking-wide uppercase drop-shadow-[0_5px_12px_rgba(0,0,0,0.3)] mb-10">
//           ALL THE BEST MANGA
//         </h1>

//         <button
//           onClick={onShopClick}
//           className="inline-flex items-center gap-4 bg-[#B91C22] hover:bg-[#99151B] text-white font-display text-2xl tracking-[0.12em] px-11 py-5 transition-all duration-200 shadow-xl hover:translate-y-[-2px]"
//         >
//           <span>VIEW COLLECTION</span>
//           <ArrowRight className="w-5 h-5" />
//         </button>
//       </div>
//     </section>
//   );
// }




import React from "react";
import { ArrowRight } from "lucide-react";

// 1. Change this URL or set it to "/images/hero-bg.jpg" if using a local file in public/images/
const HERO_BG_IMAGE =
  // "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=1920&q=85";
  "https://wallpapers.com/images/featured/anime-all-characters-hd-4r9pb6ju4v1b0m48.jpg"

export default function HeroBanner({ onShopClick }) {
  return (
    <section
      style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
      className="relative w-full h-[660px] md:h-[780px] bg-cover bg-center bg-no-repeat overflow-hidden border-y-[4px] border-[#141414] select-none"
    >
      {/* Dark Tint Overlay so white text and comic bubbles stand out clearly */}
      <div
        className="absolute inset-0 bg-black/45"
        aria-hidden="true"
      />

      {/* Top-Left Blue Halftone Comic Panel */}
      <div
        className="absolute -top-6 -left-6 w-[38%] h-[44%] halftone-blue border-b-[5px] border-r-[5px] border-[#141414] -rotate-6 origin-top-left"
        aria-hidden="true"
      />

      {/* Bottom-Right Purple Diagonal Comic Panel */}
      <div
        className="hidden sm:block absolute -bottom-14 -right-8 w-[36%] h-[38%] bg-[#6E358B] border-t-[5px] border-l-[5px] border-[#141414] -rotate-12 origin-bottom-right"
        aria-hidden="true"
      />

      {/* Comic Speech Bubble: HI (Pink Cloud) */}
      <div className="hidden sm:flex items-center justify-center absolute top-10 left-[21%] w-36 h-32 rounded-full bg-[#F48FB1] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-12">
        <span className="font-comic text-5xl text-[#B91C22] comic-text-outline tracking-wider">
          Hi
        </span>
      </div>

      {/* Comic Speech Bubble: BOOM! (Teal Box) */}
      <div className="hidden md:flex items-center justify-center absolute top-[54%] left-[4%] px-7 py-3.5 bg-[#7AC5B4] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-12">
        <span className="font-comic text-4xl text-[#7E3AF2] comic-text-outline tracking-wide">
          Boom!
        </span>
      </div>

      {/* Comic Speech Bubble: HALLO (Bottom Left) */}
      <div className="hidden lg:flex items-center justify-center absolute bottom-7 left-[14%] px-8 py-4 rounded-3xl bg-[#8CE0FF] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-[25deg]">
        <span className="font-comic text-4xl text-[#F06292] comic-text-outline tracking-wider">
          Hallo
        </span>
      </div>

      {/* Comic Burst: BANG!! (Top Right) */}
      <div className="hidden sm:flex items-center justify-center absolute top-14 right-[19%] px-8 py-5 bg-[#E040FB] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] rotate-12">
        <span className="font-comic text-4xl text-white comic-text-outline tracking-wider">
          BANG!!
        </span>
      </div>

      {/* Comic Halftone Bubble: YEAH! (Far Right) */}
      <div className="hidden md:flex items-center justify-center absolute top-[43%] right-[3%] px-7 py-4 halftone-cyan border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] rotate-6">
        <span className="font-comic text-4xl text-[#FFE600] comic-text-outline tracking-wider">
          Yeah!
        </span>
      </div>

      {/* Comic Burst: POW! (Bottom Right) */}
      <div className="hidden sm:flex items-center justify-center absolute bottom-8 right-[23%] px-7 py-3 bg-[#FFF176] border-[4px] border-[#141414] shadow-[6px_6px_0px_#141414] -rotate-6">
        <span className="font-comic text-4xl text-[#4CAF50] comic-text-outline tracking-wider">
          Pow!
        </span>
      </div>

      {/* Center Editorial Hero Headline & CTA */}
      <div className="relative z-10 h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        <p className="font-display text-white text-2xl md:text-3xl tracking-[0.14em] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)] mb-3">
          NEW SUMMER COLLECTION 20% SALE!
        </p>

        <h1 className="font-display text-white text-7xl sm:text-8xl md:text-[116px] leading-[0.94] tracking-wide uppercase drop-shadow-[0_5px_12px_rgba(0,0,0,0.45)] mb-10">
          ALL THE BEST MANGA
        </h1>

        <button
          onClick={onShopClick}
          className="inline-flex items-center gap-4 bg-[#B91C22] hover:bg-[#99151B] text-white font-display text-2xl tracking-[0.12em] px-11 py-5 transition-all duration-200 shadow-xl hover:translate-y-[-2px]"
        >
          <span>VIEW COLLECTION</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
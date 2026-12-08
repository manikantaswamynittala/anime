import React, { useState } from "react";
import { Mail, ArrowRight, ArrowUp, MessageCircle } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !agreed) {
      alert("Please enter your email and agree to the Privacy Policy.");
      return;
    }
    alert(`Subscribed ${email} to OTAKU Manga updates!`);
    setEmail("");
  };

  return (
    <footer className="relative bg-[#141414] text-white pt-24 pb-12">
      <div className="max-w-[1600px] mx-auto px-8 md:px-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 pb-20 border-b border-white/10">
        {/* Column 1: ABOUT US */}
        <div>
          <h4 className="font-display text-2xl tracking-[0.14em] uppercase mb-7">
            ABOUT US
          </h4>
          <p className="text-base text-gray-400 leading-relaxed mb-7">
            Ignissimos ducimus qui blanditiis praesentium voluptatum deleniti
            atque corrupti. Curated Japanese manga, collector box sets, and
            limited anime editions.
          </p>
          <div className="flex items-center gap-3">
            {["f", "t", "g", "i"].map((icon, idx) => (
              <a
                key={idx}
                href="#social"
                onClick={(e) => e.preventDefault()}
                className="w-11 h-11 bg-[#1F1F1F] hover:bg-[#B91C22] text-white text-sm font-bold uppercase flex items-center justify-center transition-colors"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: CONTACTS */}
        <div>
          <h4 className="font-display text-2xl tracking-[0.14em] uppercase mb-7">
            CONTACTS
          </h4>
          <p className="text-base text-gray-400 leading-relaxed mb-4">
            Germany 785 15h Street, Office 478,
            <br />
            Berlin, De 81566
          </p>
          <a
            href="#maps"
            onClick={(e) => e.preventDefault()}
            className="inline-block text-base text-gray-300 underline hover:text-white mb-6"
          >
            View on Google Maps
          </a>
          <p className="font-display text-2xl tracking-wider text-white">
            +1 840 841 25 69
          </p>
          <p className="text-base text-gray-400 mt-1.5">info@email.com</p>
        </div>

        {/* Column 3: MENU */}
        <div>
          <h4 className="font-display text-2xl tracking-[0.14em] uppercase mb-7">
            MENU
          </h4>
          <ul className="space-y-4 text-base text-gray-400">
            {["Services", "About Us", "FAQs", "News", "Contacts"].map(
              (link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Column 4: SIGN UP FOR OUR NEWSLETTER */}
        <div>
          <h4 className="font-display text-2xl tracking-[0.14em] uppercase mb-7">
            SIGN UP FOR OUR NEWSLETTER
          </h4>
          <form onSubmit={handleSubscribe}>
            <div className="flex items-center border-b border-white/25 pb-4 mb-5">
              <Mail className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email Address"
                className="bg-transparent text-base text-white placeholder-gray-400 outline-none flex-1"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="text-white hover:text-[#B91C22] transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <label className="flex items-center gap-3 text-sm text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 accent-[#B91C22]"
              />
              <span>
                I agree to the{" "}
                <span className="underline text-gray-300">Privacy Policy</span>.
              </span>
            </label>
          </form>
        </div>
      </div>

      {/* Bottom Copyright & Floating Chat / Scroll Top */}
      <div className="max-w-[1600px] mx-auto px-8 md:px-14 pt-10 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-gray-400">
        <p>OTAKU Manga Store &copy; 2026. All Rights Reserved.</p>

        <div className="flex items-center gap-4">
          {/* <button
            onClick={() => alert("Live support chat opened!")}
            className="inline-flex items-center gap-2.5 bg-white text-[#141414] font-medium text-base px-4 py-2.5 rounded-full shadow"
          >
            <span>Chat with us!</span>
            <span className="w-7 h-7 rounded-full bg-[#4ADE80] text-white flex items-center justify-center">
              <MessageCircle className="w-4 h-4" />
            </span>
          </button> */}

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="w-12 h-12 bg-[#1F1F2E] hover:bg-[#B91C22] text-white flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

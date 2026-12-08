import React from "react";
import { X, Trash2, ShoppingBag } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, cart, onRemoveItem }) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]">
      <div className="w-full max-w-lg bg-white h-full flex flex-col justify-between p-8 shadow-2xl">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between border-b border-gray-200 pb-5">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-[#B91C22]" />
              <h2 className="font-display text-3xl tracking-wider">
                YOUR MANGA BAG ({cart.reduce((a, b) => a + b.qty, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-500 hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items */}
          {cart.length === 0 ? (
            <p className="text-base text-gray-500 mt-14 text-center">
              Your manga bag is currently empty. Hover over any manga card and
              click <strong>SELECT OPTIONS</strong> to add it!
            </p>
          ) : (
            <div className="divide-y divide-gray-100 mt-5 max-h-[65vh] overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="py-5 flex items-center gap-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-24 object-cover bg-gray-100"
                  />
                  <div className="flex-1">
                    <h4 className="font-display text-xl tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-500">
                      Vol. 1 Edition &times; {item.qty}
                    </p>
                    <p className="text-base font-semibold text-[#B91C22] mt-1">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove item"
                    className="text-gray-400 hover:text-[#B91C22]"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 pt-5">
            <div className="flex justify-between font-display text-2xl tracking-wide mb-5">
              <span>SUBTOTAL</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                alert("Order placed! Thank you for shopping at OTAKU.");
                onClose();
              }}
              className="w-full bg-[#B91C22] hover:bg-[#99151B] text-white font-display text-xl tracking-[0.14em] py-4 transition-colors"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

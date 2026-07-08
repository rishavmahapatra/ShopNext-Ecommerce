"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "./cartSlice";

const Cart = () => {
  const [open, setOpen] = useState(false);

  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.items);

  const totalItems = cartItems.reduce(
    (sum: number, item: any) => sum + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <button
        onClick={() => setOpen((prev)=>!prev)}
        className="relative cursor-pointer hover:bg-neutral-200 px-4 p-2 rounded-md hover:dark:bg-neutral-800"
      >
        Cart

        {totalItems > 0 && (
          <span className="absolute top-2.5 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {totalItems}
          </span>
        )}
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed top-14 right-0 z-20 bg-black/60 backdrop-blur-sm overflow-y-auto h-screen w-full"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0  flex h-140 w-105 flex-col bg-white dark:bg-neutral-900 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-700 p-5">
              <h2 className="text-xl font-semibold">
                Shopping Cart ({totalItems})
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="text-2xl hover:text-red-500"
              >
                ✕
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-6xl">🛒</p>

                  <h2 className="mt-4 text-xl font-semibold">
                    Your cart is empty
                  </h2>

                  <p className="mt-2 text-gray-500">
                    Add products to see them here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cartItems.map((item: any) => (
                    <li
                      key={item.id}
                      className="flex gap-3 border-b border-neutral-700 pb-4"
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-16 w-16 rounded-lg object-cover"
                      />

                      <div className="flex flex-1 flex-col">
                        <h3 className="line-clamp-2 font-medium">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          ${item.price}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center overflow-hidden rounded-full border border-yellow-500">
                            <button
                              onClick={() => dispatch(removeFromCart(item))}
                              className="px-3 py-1 hover:bg-yellow-500 hover:text-black"
                            >
                              −
                            </button>

                            <span className="px-3">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => dispatch(addToCart(item))}
                              className="px-3 py-1 hover:bg-yellow-500 hover:text-black"
                            >
                              +
                            </button>
                          </div>

                          <p className="font-semibold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-neutral-700 p-5">
                <div className="mb-4 flex items-center justify-between text-lg font-semibold">
                  <span>Total</span>

                  <span>${totalPrice.toFixed(2)}</span>
                </div>

                <button className="w-full rounded-lg bg-yellow-500 py-3 font-semibold text-black transition hover:bg-yellow-400">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
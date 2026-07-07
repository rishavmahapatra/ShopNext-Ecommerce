"use client";

import React, { useEffect, useState } from "react";
import { addToCart } from "./cartSlice";
import { useDispatch,useSelector } from "react-redux";

interface Props {
  product: Product;
  onClose: () => void;
}
interface Review {
  rating: number;
  comment: string;
  reviewerName: string;
  date: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  returnPolicy: string;
  minimumOrderQuantity: number;
  images: string[];
  thumbnail: string;
  reviews: Review[];
}

export default function ProductDetail({ product, onClose }: Props) {
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [message,setMessage] = useState("");
  const dispatch = useDispatch();
  const cart = useSelector((state:any)=>state.cart.items)
  console.log(cart);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  
  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      {message && <div className="absolute left-1/2 top-1 -translate-x-1/2 bg-green-600 rounded-md p-1">{message}</div>}
         <div className="min-h-screen flex items-start justify-center py-10 px-4 overflow-scroll">
      <div
        className="bg-white dark:bg-zinc-900 w-[95%] max-w-6xl rounded-xl p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl font-bold cursor-pointer"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-10">
          {/* IMAGE SECTION */}
          <div>
            <img
              src={activeImage}
              alt={product.title}
              className="rounded-lg w-full mb-4"
            />

            <div className="flex gap-3">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-16 rounded-md cursor-pointer border ${
                    activeImage === img
                      ? "border-black dark:border-white"
                      : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* DETAILS SECTION */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">{product.title}</h2>

            <p className="text-gray-500">Brand: {product.brand}</p>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <span className="text-yellow-500 text-lg">
                {"★".repeat(Math.round(product.rating))}
              </span>
              <span className="text-sm text-gray-600">
                {product.rating} / 5
              </span>
            </div>

            {/* Pricing */}
            <div className="space-y-1">
              <p className="text-2xl font-semibold">${discountedPrice}</p>
              <p className="line-through text-gray-400">${product.price}</p>
              <p className="text-green-600 text-sm">
                {product.discountPercentage}% OFF
              </p>
            </div>

            {/* Stock */}
            <p
              className={`font-semibold ${
                product.stock > 0 ? "text-green-600" : "text-red-500"
              }`}
            >
              {product.stock > 0
                ? `In Stock (${product.stock} available)`
                : "Out of Stock"}
            </p>

            <p>{product.description}</p>

            {/* Product Meta Info */}
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1 pt-4 border-t">
              <p>SKU: {product.sku}</p>
              <p>Weight: {product.weight}g</p>
              <p>
                Dimensions: {product.dimensions.width} x{" "}
                {product.dimensions.height} x {product.dimensions.depth} cm
              </p>
              <p>Warranty: {product.warrantyInformation}</p>
              <p>Shipping: {product.shippingInformation}</p>
              <p>Return Policy: {product.returnPolicy}</p>
              <p>Minimum Order: {product.minimumOrderQuantity}</p>
              <p>Status: {product.availabilityStatus}</p>
            </div>

           <button
  onClick={() => {
    dispatch(addToCart(product));
    setMessage("✅ Added to cart");
    setTimeout(() => setMessage(""), 900);
  }}
  className="mt-6 bg-black text-white px-6 py-3 rounded-md hover:opacity-80 transition w-full cursor-pointer"
>
  Add to Cart
</button>
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <div className="my-10 border-t py-6">
          <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>

          <div className="space-y-4 max-h-60 ">
            {product.reviews.map((review, index) => (
              <div
                key={index}
                className="border p-4 rounded-md dark:border-gray-700"
              >
                <div className="flex justify-between">
                  <p className="font-semibold">{review.reviewerName}</p>
                  <span className="text-yellow-500">
                    {"★".repeat(review.rating)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

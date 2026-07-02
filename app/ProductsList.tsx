"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import ProductDetail from "./ProductDetail";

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
interface Review {
  rating: number;
  comment: string;
  reviewerName: string;
  date: string;
}

function ProductsList({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [openSort, setOpenSort] = useState(false);
  const [category, setCategory] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const sortOptions = [
    { label: "Featured", value: "featured" },
    { label: "Price: Low to High", value: "low-high" },
    { label: "Price: High to Low", value: "high-low" },
    { label: "Rating", value: "rating" },
  ];
  const filteredProduct = products
    .filter((i) => {
      if (category.length === 0) return i;
      return i.category === category;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "low-high":
          return a.price - b.price;

        case "high-low":
          return b.price - a.price;

        case "rating":
          return b.rating - a.rating;

        default:
          return 0; // Featured (original order)
      }
    });
  const categories = [...new Set(products.map((i) => i.category))];
  return (
    <div className="relative pt-16">
      <Navbar
        query={query}
        setQuery={setQuery}
        products={products}
        categories={categories}
        category={category}
        setCategory={setCategory}
        setSelectedProduct={setSelectedProduct}
      />
      <div className="sticky bg-background top-14 flex items-center justify-between p-4 my-2 z-20 text-xl font-semibold m-2">
        <div>
        {category.length === 0 ? "ALL PRODUCTS" : `${category.toUpperCase()}`}{" "}
        <span className="mr-6 text-sm text-gray-600 dark:text-gray-300">
          ( Total result: {filteredProduct.length} )
        </span>
          {category.length !== 0 && (
          <span
            onClick={() => {
              (setCategory(""), window.scrollTo(0, 0));
            }}
            className="border p-2 dark:border-gray-500 rounded-full text-xs cursor-pointer dark:hover:bg-red-600 hover:bg-red-400"
          >
            Clear Filter x
          </span>
        )}
        </div>
      
        <div className="relative text-sm inline-block ml-4">
          Sort By:
          <button
            onClick={() => setOpenSort(!openSort)}
            className="cursor-pointer rounded-md px-3 py-1"
          >
            {sortOptions.find((s) => s.value === sortBy)?.label}
          </button>
          {openSort && (
            <div className="absolute right-0 mt-2 w-52 rounded-md border bg-white dark:bg-zinc-900 shadow-lg z-50">
              {sortOptions.map((option) => (
                <div
                  key={option.value}
                  onClick={() => {
                    setSortBy(option.value);
                    setOpenSort(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-6 flex-1 px-2 pb-6 m-4">
        {filteredProduct.map((product) => (
          <div
            onClick={() => setSelectedProduct(product)}
            className="bg-neutral-200 dark:bg-zinc-900 rounded-md group border dark:border-gray-600 transition-all ease-in-out cursor-pointer"
            key={product.id}
          >
            <img
              className="group-hover:scale-106 transition-all"
              src={product.thumbnail}
              alt="img"
            />
            <div className="dark:bg-zinc-800 bg-zinc-300 p-3 h-32 rounded-b-sm">
              <h3 className="mx-auto text-sm font-semibold text-left line-clamp-1">
                {product.title}
              </h3>
              <p className="mx-px my-3 mb-0 font-sans text-neutral-700 dark:text-neutral-300 text-sm line-clamp-3">
                {product.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* ) : (
        <div className="text-lg font-mono font-semibold h-[calc(100vh-64px)] flex justify-center items-center">
          Sorry.. No macthing product found !
        </div>
      )} */}
      {/* modal product-details */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

export default ProductsList;

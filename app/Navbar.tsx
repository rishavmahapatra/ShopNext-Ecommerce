"use client";
import Link from "next/link";
import Categories from "./Categories";
import { cache, useState } from "react";
import Cart from "./Cart";

interface Product {
  id: number;
  title: string;
  thumbnail: string;
  description: string;
}
export default function Navbar({
  query,
  setQuery,
  categories,
  category,
  setCategory,
  products,
  setSelectedProduct,
}: {
  query: string;
  setQuery: Function;
  categories: string[];
  category: string;
  setCategory: Function;
  products: Product[];
  setSelectedProduct: Function;
}) {
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);

  const searchedProduct = products.filter(
    (i) =>
      i.title.toLowerCase().includes(query.toLowerCase()) ||
      i.description.toLowerCase().includes(query.toLowerCase()),
  );
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!searchedProduct.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev < searchedProduct.length - 1 ? prev + 1 : 0,
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev > 0 ? prev - 1 : searchedProduct.length - 1,
      );
    }

    if (e.key === "Enter") {
      if (highlightIndex >= 0) {
        setSelectedProduct(searchedProduct[highlightIndex]);
        setQuery("");
        setHighlightIndex(-1);
      }
    }
  };

  return (
    <div>
      <div className="nav drop-shadow-sm fixed w-full px-6 py-2 z-50 flex items-center justify-between top-0 bg-neutral-100 dark:bg-neutral-900">
        <div
          onClick={() => {
            (setCategory(""), window.scrollTo(0, 0));
          }}
          className="text-2xl scroll-smooth"
        >
          <img className="w-30 bg-black p-1 rounded-md" src="logo.png" alt="logo"/>
        </div>
        <div className="flex items-center gap-16">
          <Categories
            categories={categories}
            category={category}
            setCategory={setCategory}
          />
          <div className="search-box relative w-full lg:min-w-96 bg-neutral-200 dark:bg-neutral-800 rounded-sm">
            <div className="absolute left-0 rounded-l-sm p-1 px-2 bg-slate-300 dark:bg-slate-700">
              🔍
            </div>
            <input
              type="text"
              value={query}
              onKeyDown={handleKeyDown}
              className="w-full relative px-10 py-1 focus:outline-none focus:ring-1 focus:ring-gray-500 focus:rounded-sm"
              placeholder="Search All Products"
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlightIndex(-1); // reset when typing
              }}
            />
            <div
              className={`absolute top-full translate-y-0.5 w-full ${query.length !== 0 && searchedProduct.length !== 0 && "border-x border-b border-gray-300 dark:border-gray-700 drop-shadow-2xl"}  max-h-150 rounded-b-lg overflow-x-hidden overflow-scroll`}
            >
              {query.length !== 0 &&
                searchedProduct.map((items, index) => (
                  <div
                    key={items.id}
                    onClick={() => setSelectedProduct(items)}
                    className={`flex cursor-pointer items-center whitespace-nowrap
      ${
        index === highlightIndex
          ? "bg-slate-400 dark:bg-neutral-700"
          : "bg-neutral-200 dark:bg-neutral-900 hover:bg-neutral-300 hover:dark:bg-neutral-800"
      }`}
                  >
                    <img src={items.thumbnail} width={55} alt="pic" />
                    <p className="text-sm">{items.title}</p>
                  </div>
                ))}
            </div>
            <div
              onClick={() => setQuery("")}
              className={`absolute right-0 cursor-pointer top-0 ${query.length > 0 ? "block" : "hidden"} rounded-r-sm px-2 p-1`}
            >
              x
            </div>
          </div>
        </div>
        <div className="mr-6 text-sm text-gray-600 dark:text-gray-300"></div>
        <Cart />
      </div>
    </div>
  );
}

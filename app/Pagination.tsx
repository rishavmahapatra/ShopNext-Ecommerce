"use client";

import { useState } from "react";

interface Product {
  id: number;
  title: string;
  thumbnail: string;
  description: string
}

export default function ProductsList({ products }: { products: Product[] }) {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 12;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const selectedProducts = products.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const totalPages = Math.ceil(products.length / itemsPerPage);
  // console.log(startIndex)

  return (
    <div className="flex flex-col h-screen">
      {/* <Page /> */}
        <h1 className="text-center text-xl font-bold p-3">All Products</h1>
      {/* Products */}
      <div className="grid grid-cols-4 gap-3 flex-1 overflow-auto">
        {selectedProducts.map((product) => (
          <div
            className="bg-neutral-200 dark:bg-neutral-700 rounded-md m-2 h-110"
            key={product.id}
          >
            <div className="mx-auto text-center p-2">{product.title}</div>
            <img src={product.thumbnail} alt="img" />
            <p className="m-3 text-neutral-700 dark:text-neutral-200 line-clamp-2">{product.description}</p>
          </div>
        ))}
      </div>
      {/* Pagination Buttons */}
      <div className="flex justify-center gap-3 p-4">
        <button className="cursor-pointer" style={{color: currentPage!==1 ? "white" :"gray"}} disabled={currentPage===1} onClick={() => setCurrentPage((prev) => prev - 1)}>prev</button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            style={{
              margin: "5px",
              cursor: "pointer",
              fontWeight: currentPage === index + 1 ? "bold" : "normal",
              textDecoration: currentPage === index + 1 ? "underline" : "",
            }}
          >
            {index + 1}
          </button>
        ))}
        <button className="cursor-pointer" style={{color: currentPage!==totalPages ? "white" :"gray"}} disabled={currentPage===totalPages} onClick={() => setCurrentPage(currentPage + 1)}>next</button>
      </div>
    </div>
  );
}

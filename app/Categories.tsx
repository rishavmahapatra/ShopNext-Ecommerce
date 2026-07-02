"use client";
import React, { useState } from "react";

export default function Categories({
  categories,
  category,
  setCategory,
}: {
  categories: string[];
  category: string;
  setCategory: Function
}) {
  const [open,setOpen] = useState(false)
  return (
    <div className="relative">
      
      {/* Trigger */}
      <div onClick={()=>{setOpen((prev)=>!prev)}} className={`flex px-4 group relative hover:bg-neutral-200 hover:rounded-md rounded-t-md
          hover:dark:bg-neutral-800 ${open? "dark:bg-slate-800 bg-slate-200": ""} items-center cursor-pointer select-none p-2`}>
        <h1 className="whitespace-nowrap">All Categories</h1>
        {/* <span className={`ml-2 text-sm transition-transform duration-200 ${!open ? "rotate-90": ""}`}>
          ↓
        </span> */}
      </div>

      {/* Dropdown */}
      <div
        className=
          {`absolute left-60 -translate-x-1/2
          top-full ${open ? "grid" : "hidden"}
          grid-cols-4 gap-4
          min-w-230 bg-gray-100
          dark:bg-neutral-950
          p-5 rounded-md shadow-2xl
          z-50 drop-shadow-2xl`}
        
      >
        {categories.map((cat, idx) => (
          <div
            key={idx}
            onClick={() => {setCategory(cat),setOpen(false)}}
            className={`
              ${
                cat === category
                        ? "dark:bg-green-800 bg-green-400"
                : "dark:bg-zinc-900 bg-gray-200"
              }
              px-3 py-2
              rounded-md
              cursor-pointer hover:bg-green-500 dark:hover:bg-green-700
              text-center
              text-sm
              whitespace-nowrap
              transition
            `}
          >
            {cat.toUpperCase()}
          </div>
        ))}
      </div>
    </div>
  );
}

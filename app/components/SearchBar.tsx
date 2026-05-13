"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="
      flex
      items-center
      gap-3
      bg-[#161616]
      border
      border-[#222]
      rounded-xl
      px-4
      py-3
    ">

      <Search className="w-5 h-5 text-[#777]" />

      <input
        placeholder="Search writers..."
        className="
          bg-transparent
          outline-none
          text-white
          w-full
        "
      />

    </div>
  );
}
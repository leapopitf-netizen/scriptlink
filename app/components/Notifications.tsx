"use client";

import { Bell } from "lucide-react";

export default function Notifications() {
  return (
    <button className="
      relative
      p-3
      rounded-xl
      bg-[#161616]
      hover:bg-[#1E1E1E]
      transition
    ">

      <Bell className="w-5 h-5 text-white" />

      <span className="
        absolute
        top-1
        right-1
        w-2
        h-2
        rounded-full
        bg-red-500
      " />

    </button>
  );
}
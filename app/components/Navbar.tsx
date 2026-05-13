"use client";

import { Search, Bell, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/lib/useUser";

export default function Navbar() {
  const { user } = useUser();

  return (
    <nav className="h-[70px] bg-[#111111]/90 backdrop-blur-[20px] border-b border-[#222] px-6 flex items-center justify-between fixed top-0 left-0 right-0 z-50">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-2xl">🎬</span>
        <span className="text-white font-bold text-xl">ScriptLink</span>
      </div>

      {/* Navigation LINKS */}
      <div className="flex items-center gap-6 text-white">
        <Link href="/" className="hover:text-[#7B2EFF]">Home</Link>
        <Link href="/chat" className="hover:text-[#7B2EFF]">Chat</Link>
        <Link href="/editor" className="hover:text-[#7B2EFF]">Editor</Link>
        <Link href="/profile" className="hover:text-[#7B2EFF]">Profile</Link>

        {user ? (
          <span className="text-green-400 text-sm">
            👤 {user.email}
          </span>
        ) : (
          <Link href="/login" className="hover:text-[#7B2EFF]">
            Login
          </Link>
        )}
      </div>

      {/* Right icons */}
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-[#AAAAAA] w-4 h-4" />
          <input
            className="bg-[#1E1E1E] text-white pl-9 pr-3 py-1 rounded-md text-sm"
            placeholder="Search..."
          />
        </div>

        <Bell className="text-white w-5 h-5" />
        <MessageCircle className="text-white w-5 h-5" />
      </div>

    </nav>
  );
}
"use client";

import { Linkedin, Twitter, Mail } from "lucide-react"; // 👈 ICI

export default function Footer() {
  return (
    <footer className="p-6 bg-[#111] text-white flex justify-between">
      
      <p>© ScriptLink</p>

      <div className="flex gap-4">
        <Linkedin />
        <Twitter />
        <Mail />
      </div>

    </footer>
  );
}
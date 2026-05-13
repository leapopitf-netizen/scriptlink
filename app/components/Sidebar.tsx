"use client";

import Link from "next/link";

import {
  Home,
  Film,
  Users,
  MessageCircle,
  FileText,
  TrendingUp,
  Settings,
} from "lucide-react";

import { usePathname } from "next/navigation";

const menuItems = [
  {
    icon: Home,
    label: "Home",
    href: "/",
  },
  {
    icon: Film,
    label: "Projects",
    href: "/projects",
  },
  {
    icon: Users,
    label: "Writers",
    href: "/writers",
  },
  {
    icon: MessageCircle,
    label: "Messages",
    href: "/messages",
  },
  {
    icon: FileText,
    label: "Workshop",
    href: "/workshop",
  },
  {
    icon: TrendingUp,
    label: "Trending",
    href: "/trending",
  },
  {
    icon: Settings,
    label: "Settings",
    href: "/settings",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[260px] bg-[#0D0D0D] border-r border-[#222] fixed left-0 top-[70px] bottom-0 pt-6">

      <nav className="flex flex-col gap-2 px-4">

        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive = pathname === item.href;

          return (
            <Link
              href={item.href}
              key={item.label}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? "bg-[#7B2EFF] text-white shadow-[0_0_20px_rgba(123,46,255,0.5)]"
                  : "text-white hover:bg-[#1E1E1E] hover:text-[#7B2EFF] hover:scale-105"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  isActive
                    ? "drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                    : ""
                }`}
              />

              <span className="font-medium">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
"use client";

import Link from "next/link";

import {
  Flame,
  Users,
  Film,
  Bell,
  Search,
} from "lucide-react";

export default function RightPanel() {

  const trending = [
    { tag: "SciFi", count: "12.5K" },
    { tag: "Anime", count: "8.2K" },
    { tag: "Thriller", count: "6.7K" },
    { tag: "Drama", count: "5.3K" },
    { tag: "Netflix", count: "20K" },
  ];

  const activeWriters = [
    { name: "Sarah Chen", avatar: "SC", status: "online" },
    { name: "Marcus Wright", avatar: "MW", status: "online" },
    { name: "Elena Rodriguez", avatar: "ER", status: "online" },
    { name: "David Kim", avatar: "DK", status: "online" },
    { name: "Yanis Hamoudi", avatar: "YH", status: "online" },
  ];

  const popularProjects = [
    { title: "Dark Horizon", genre: "Sci-Fi", members: 12 },
    { title: "Silent Echo", genre: "Thriller", members: 8 },
    { title: "Tokyo Dreams", genre: "Anime", members: 15 },
    { title: "Cursed Night", genre: "Horror", members: 22 },
  ];

  const notifications = [
    "Marcus liked your screenplay",
    "New writer joined your project",
    "Dark Horizon is trending",
  ];

  return (
    <aside className="
      w-[320px]
      bg-[#0D0D0D]
      border-l
      border-[#222]
      fixed
      right-0
      top-[70px]
      bottom-0
      p-6
      overflow-y-auto
    ">

      <div className="space-y-6">

        {/* SEARCH */}
        <div className="
          bg-[#161616]
          rounded-2xl
          p-4
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        ">

          <div className="
            flex
            items-center
            gap-3
            bg-[#1E1E1E]
            rounded-xl
            px-4
            py-3
          ">

            <Search className="w-5 h-5 text-[#777]" />

            <input
              type="text"
              placeholder="Search writers..."
              className="
                bg-transparent
                outline-none
                text-white
                w-full
                placeholder:text-[#777]
              "
            />

          </div>
        </div>

        {/* NOTIFICATIONS */}
        <div className="
          bg-[#161616]
          rounded-2xl
          p-5
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        ">

          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-[#7B2EFF]" />
            <h3 className="text-white font-bold">
              Notifications
            </h3>
          </div>

          <div className="space-y-3">

            {notifications.map((notif, index) => (
              <div
                key={index}
                className="
                  p-3
                  rounded-xl
                  bg-[#1E1E1E]
                  hover:bg-[#252525]
                  transition
                  cursor-pointer
                "
              >
                <p className="text-sm text-[#DDDDDD]">
                  {notif}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* TRENDING */}
        <div className="
          bg-[#161616]
          rounded-2xl
          p-5
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        ">

          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-[#7B2EFF]" />

            <h3 className="text-white font-bold">
              Trending
            </h3>
          </div>

          <div className="space-y-3">

            {trending.map((item) => (
              <Link
                href={`/trending/${item.tag}`}
                key={item.tag}
                className="
                  flex
                  items-center
                  justify-between
                  p-3
                  rounded-lg
                  hover:bg-[#1E1E1E]
                  transition-all
                  duration-300
                  cursor-pointer
                  hover:scale-105
                "
              >

                <span className="text-[#7B2EFF] font-medium">
                  #{item.tag}
                </span>

                <span className="text-[#AAAAAA] text-sm">
                  {item.count}
                </span>

              </Link>
            ))}

          </div>
        </div>

        {/* ACTIVE WRITERS */}
        <div className="
          bg-[#161616]
          rounded-2xl
          p-5
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        ">

          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-[#7B2EFF]" />

            <h3 className="text-white font-bold">
              Active Writers
            </h3>
          </div>

          <div className="space-y-2">

            {activeWriters.map((writer) => (
              <Link
                href="/profile"
                key={writer.name}
                className="
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  hover:bg-[#1E1E1E]
                  transition-all
                  duration-300
                  cursor-pointer
                  hover:scale-105
                  hover:shadow-[0_5px_15px_rgba(123,46,255,0.2)]
                "
              >

                <div className="relative">

                  <div className="
                    w-10
                    h-10
                    rounded-full
                    bg-gradient-to-br
                    from-[#7B2EFF]
                    to-[#00BFFF]
                    flex
                    items-center
                    justify-center
                    text-white
                    text-sm
                    font-semibold
                  ">
                    {writer.avatar}
                  </div>

                  <span className="
                    absolute
                    bottom-0
                    right-0
                    w-3
                    h-3
                    bg-green-500
                    rounded-full
                    border-2
                    border-[#161616]
                    animate-pulse
                  " />

                </div>

                <div>
                  <p className="text-white text-sm font-medium">
                    {writer.name}
                  </p>

                  <p className="text-[#777] text-xs">
                    Online
                  </p>
                </div>

              </Link>
            ))}

          </div>
        </div>

        {/* POPULAR PROJECTS */}
        <div className="
          bg-[#161616]
          rounded-2xl
          p-5
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        ">

          <div className="flex items-center gap-2 mb-4">
            <Film className="w-5 h-5 text-[#7B2EFF]" />

            <h3 className="text-white font-bold">
              Popular Projects
            </h3>
          </div>

          <div className="space-y-3">

            {popularProjects.map((project) => (
              <Link
                href="/projects"
                key={project.title}
                className="
                  block
                  p-4
                  rounded-2xl
                  bg-[#1E1E1E]
                  hover:bg-[#252525]
                  transition-all
                  duration-300
                  cursor-pointer
                  border
                  border-transparent
                  hover:border-[#7B2EFF]
                  hover:scale-[1.02]
                "
              >

                <h4 className="text-white font-semibold mb-2">
                  {project.title}
                </h4>

                <div className="
                  flex
                  items-center
                  justify-between
                ">

                  <span className="text-[#AAAAAA] text-xs">
                    {project.genre}
                  </span>

                  <span className="text-[#7B2EFF] text-xs">
                    {project.members} members
                  </span>

                </div>

              </Link>
            ))}

          </div>
        </div>

      </div>
    </aside>
  );
}
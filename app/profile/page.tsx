"use client";

import {
  MapPin,
  Link as LinkIcon,
  Users,
  Film,
  Award,
  Star,
} from "lucide-react";

export default function ProfilePage() {

  const projects = [
    {
      title: "Cursed Night",
      genre: "Horror",
      status: "In Production",
    },
    {
      title: "Dark Horizon",
      genre: "Sci-Fi",
      status: "Completed",
    },
    {
      title: "Silent Echo",
      genre: "Thriller",
      status: "Writing",
    },
  ];

  const badges = [
    "Top Writer",
    "Horror Master",
    "Trending Creator",
    "Verified Screenwriter",
  ];

  return (
    <div className="
      min-h-screen
      bg-[#0D0D0D]
      text-white
      ml-[260px]
      mr-[320px]
      pt-[70px]
    ">

      {/* BANNER */}
      <div className="
        h-[260px]
        w-full
        bg-gradient-to-r
        from-[#7B2EFF]
        via-[#5B21B6]
        to-[#00BFFF]
        relative
        overflow-hidden
      ">

        <div className="
          absolute
          inset-0
          bg-black/20
        " />

      </div>

      {/* PROFILE SECTION */}
      <div className="px-10 pb-10">

        <div className="
          flex
          items-end
          justify-between
          -mt-16
          relative
          z-10
        ">

          <div className="flex items-end gap-6">

            {/* AVATAR */}
            <div className="
              w-36
              h-36
              rounded-full
              border-4
              border-[#0D0D0D]
              bg-gradient-to-br
              from-[#7B2EFF]
              to-[#00BFFF]
              flex
              items-center
              justify-center
              text-5xl
              font-bold
              shadow-[0_10px_40px_rgba(123,46,255,0.5)]
            ">
              YH
            </div>

            {/* USER INFO */}
            <div className="pb-3">

              <h1 className="text-4xl font-bold">
                Hamoudi Yanis
              </h1>

              <p className="text-[#AAAAAA] mt-1">
                Professional Screenwriter & Story Creator
              </p>

              <div className="
                flex
                items-center
                gap-5
                mt-4
                text-sm
                text-[#AAAAAA]
              ">

                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Algeria
                </div>

                <div className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  ScriptLink Creator
                </div>

              </div>

            </div>

          </div>

          {/* FOLLOW BUTTON */}
          <button className="
            px-6
            py-3
            rounded-xl
            bg-[#7B2EFF]
            hover:bg-[#6A25E8]
            transition
            font-semibold
            shadow-[0_0_25px_rgba(123,46,255,0.4)]
          ">
            Follow
          </button>

        </div>

        {/* STATS */}
        <div className="
          grid
          grid-cols-4
          gap-5
          mt-10
        ">

          <div className="
            bg-[#161616]
            rounded-2xl
            p-6
            border
            border-[#222]
          ">
            <Users className="w-6 h-6 text-[#7B2EFF] mb-3" />

            <h2 className="text-3xl font-bold">
              12.4K
            </h2>

            <p className="text-[#AAAAAA] mt-1">
              Followers
            </p>
          </div>

          <div className="
            bg-[#161616]
            rounded-2xl
            p-6
            border
            border-[#222]
          ">
            <Film className="w-6 h-6 text-[#7B2EFF] mb-3" />

            <h2 className="text-3xl font-bold">
              24
            </h2>

            <p className="text-[#AAAAAA] mt-1">
              Scripts Published
            </p>
          </div>

          <div className="
            bg-[#161616]
            rounded-2xl
            p-6
            border
            border-[#222]
          ">
            <Award className="w-6 h-6 text-[#7B2EFF] mb-3" />

            <h2 className="text-3xl font-bold">
              8
            </h2>

            <p className="text-[#AAAAAA] mt-1">
              Awards
            </p>
          </div>

          <div className="
            bg-[#161616]
            rounded-2xl
            p-6
            border
            border-[#222]
          ">
            <Star className="w-6 h-6 text-[#7B2EFF] mb-3" />

            <h2 className="text-3xl font-bold">
              96%
            </h2>

            <p className="text-[#AAAAAA] mt-1">
              Rating
            </p>
          </div>

        </div>

        {/* BIO */}
        <div className="
          mt-8
          bg-[#161616]
          rounded-2xl
          p-6
          border
          border-[#222]
        ">

          <h2 className="text-2xl font-bold mb-4">
            About
          </h2>

          <p className="
            text-[#CCCCCC]
            leading-8
          ">
            Creator of ScriptLink and professional screenwriter focused on
            horror, sci-fi and psychological thriller stories.
            Building cinematic universes with deep lore, strong tension
            and unforgettable characters.
          </p>

        </div>

        {/* BADGES */}
        <div className="
          mt-8
          bg-[#161616]
          rounded-2xl
          p-6
          border
          border-[#222]
        ">

          <h2 className="text-2xl font-bold mb-5">
            Writer Badges
          </h2>

          <div className="
            flex
            flex-wrap
            gap-4
          ">

            {badges.map((badge) => (
              <div
                key={badge}
                className="
                  px-5
                  py-3
                  rounded-xl
                  bg-[#1E1E1E]
                  border
                  border-[#7B2EFF]
                  text-[#7B2EFF]
                  font-medium
                  shadow-[0_0_20px_rgba(123,46,255,0.2)]
                "
              >
                {badge}
              </div>
            ))}

          </div>

        </div>

        {/* PORTFOLIO */}
        <div className="
          mt-8
          bg-[#161616]
          rounded-2xl
          p-6
          border
          border-[#222]
        ">

          <h2 className="text-2xl font-bold mb-5">
            Film Portfolio
          </h2>

          <div className="
            grid
            grid-cols-3
            gap-5
          ">

            {projects.map((project) => (
              <div
                key={project.title}
                className="
                  bg-[#1E1E1E]
                  rounded-2xl
                  p-5
                  hover:border-[#7B2EFF]
                  border
                  border-transparent
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  cursor-pointer
                "
              >

                <div className="
                  h-[180px]
                  rounded-xl
                  bg-gradient-to-br
                  from-[#7B2EFF]
                  to-[#00BFFF]
                  mb-4
                " />

                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>

                <div className="
                  flex
                  items-center
                  justify-between
                  mt-3
                ">

                  <span className="text-[#AAAAAA]">
                    {project.genre}
                  </span>

                  <span className="
                    text-xs
                    px-3
                    py-1
                    rounded-full
                    bg-[#7B2EFF]
                  ">
                    {project.status}
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}
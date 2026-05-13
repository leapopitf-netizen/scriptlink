"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Repeat2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

/* =========================
   REACTIONS CINÉMA
========================= */
const reactions = ["🎬", "❤️", "😂", "🔥", "😢", "👍"];

export default function PostCard({
  id,
  username,
  handle,
  avatar,
  content,
  image,
  shares,
  refreshPosts,
}: any) {

  const { user } = useUser();

  const [reaction, setReaction] = useState<string>("🎬");
  const [openReactions, setOpenReactions] = useState(false);

  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState<any[]>([]);
  const [openComments, setOpenComments] = useState(false);

  /* =========================
     LOAD COMMENTS
  ========================= */
  const fetchComments = async () => {
    const { data } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", id)
      .order("created_at", { ascending: true });

    setCommentsList(data || []);
  };

  useEffect(() => {
    fetchComments();
  }, []);

  /* =========================
     LOAD USER REACTION
  ========================= */
  useEffect(() => {
    if (!user) return;

    const loadReaction = async () => {
      const { data } = await supabase
        .from("reactions")
        .select("emoji")
        .eq("post_id", id)
        .eq("user_id", user.id)
        .maybeSingle();

      if (data?.emoji) {
        setReaction(data.emoji);
      }
    };

    loadReaction();
  }, [id, user]);

  /* =========================
     SEND REACTION
  ========================= */
  const react = async (emoji: string) => {
    if (!user) return;

    setReaction(emoji);
    setOpenReactions(false);

    const { error } = await supabase
      .from("reactions")
      .upsert({
        post_id: id,
        user_id: user.id,
        emoji,
      });

    if (error) {
      console.log(error.message);
    }

    refreshPosts?.();
  };

  /* =========================
     SEND COMMENT
  ========================= */
  const sendComment = async () => {
    if (!user || !comment.trim()) return;

    const { data, error } = await supabase
      .from("comments")
      .insert([
        {
          post_id: id,
          user_id: user.id,
          username: user.email,
          content: comment,
        },
      ])
      .select();

    if (error) {
      alert(error.message);
      return;
    }

    setCommentsList((p) => [...p, ...(data || [])]);
    setComment("");
  };

  return (
    <div className="bg-[#161616] rounded-2xl p-8 relative">

      {/* USER */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7B2EFF] to-[#00BFFF] flex items-center justify-center text-white">
          {avatar}
        </div>

        <div>
          <h3 className="text-white font-semibold">{username}</h3>
          <p className="text-[#AAAAAA] text-sm">@{handle}</p>
        </div>
      </div>

      {/* CONTENT */}
      <p className="text-white mb-4">{content}</p>

      {image && <img src={image} className="rounded-xl mb-4" />}

      {/* ACTIONS */}
      <div className="flex items-center gap-8 text-[#AAAAAA]">

        {/* 🎬 REACTIONS */}
        <div className="relative">

          <button
            onClick={() => setOpenReactions(!openReactions)}
            className="text-2xl hover:scale-110 transition"
          >
            {reaction}
          </button>

          {openReactions && (
            <div className="absolute bottom-10 flex gap-2 bg-black p-2 rounded-xl border border-[#D4AF37]">
              {reactions.map((r) => (
                <button
                  key={r}
                  onClick={() => react(r)}
                  className="text-2xl hover:scale-125 transition"
                >
                  {r}
                </button>
              ))}
            </div>
          )}

        </div>

        {/* 💬 COMMENTS */}
        <button
          onClick={() => setOpenComments(!openComments)}
          className="flex items-center gap-2 hover:text-[#D4AF37]"
        >
          <MessageCircle className="w-5 h-5" />
          <span>{commentsList.length}</span>
        </button>

        {/* 🔁 SHARE */}
        <button className="flex items-center gap-2 hover:text-[#7B2EFF]">
          <Repeat2 className="w-5 h-5" />
          <span>{shares}</span>
        </button>

      </div>

      {/* 💬 COMMENTS */}
      {openComments && (
        <div className="mt-5 p-4 rounded-xl bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#D4AF37]/30">

          <div className="space-y-3 max-h-60 overflow-y-auto">
            {commentsList.map((c) => (
              <div key={c.id} className="p-3 bg-[#111] rounded-lg">
                <p className="text-[#D4AF37] text-sm font-semibold">
                  {c.username}
                </p>
                <p className="text-white text-sm">{c.content}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-4">

            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Écrire un commentaire..."
              className="flex-1 p-3 bg-[#111] border border-[#D4AF37]/30 text-white rounded-lg"
            />

            <button
              onClick={sendComment}
              className="px-5 py-3 bg-gradient-to-r from-[#D4AF37] to-yellow-500 text-black font-bold rounded-lg"
            >
              Send
            </button>

          </div>

        </div>
      )}

    </div>
  );
}
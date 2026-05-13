"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

export default function CreatePost({ onPostCreated }: any) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useUser();

  const createPost = async () => {
    if (!content.trim()) return;
    if (!user) {
      alert("Tu dois être connecté");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("posts")
      .insert([
        {
          content,

          // 👤 USER RÉEL SUPABASE
          username: user.email,
          handle: user.email?.split("@")[0],
          avatar: user.email?.charAt(0).toUpperCase(),

          user_id: user.id,
          email: user.email,

          likes: 0,
          comments: 0,
          shares: 0,
        },
      ])
      .select();

    setLoading(false);

    if (error) {
      console.log("ERROR:", error.message);
      alert("Erreur: " + error.message);
      return;
    }

    setContent("");
    onPostCreated();
  };

  return (
    <div className="bg-[#161616] p-4 rounded-xl mb-6">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Écris ton post..."
        className="w-full bg-[#1E1E1E] text-white p-3 rounded-lg outline-none"
      />

      <button
        onClick={createPost}
        disabled={loading}
        className="mt-3 bg-purple-600 px-4 py-2 rounded-lg text-white"
      >
        {loading ? "Posting..." : "Poster"}
      </button>
    </div>
  );
}
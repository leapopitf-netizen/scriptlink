"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import RightPanel from "./components/RightPanel";
import PostCard from "./components/PostCard";
import CreatePost from "./components/CreatePost";

export default function Page() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔄 FETCH POSTS
  const fetchPosts = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.log("Supabase error:", error.message);
        setPosts([]);
        return;
      }

      setPosts(data || []);
    } catch (err) {
      console.log("Unexpected error:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();

    // ⚡ REALTIME SUPABASE (LIVE UPDATES)
    const channel = supabase
      .channel("posts-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "posts" },
        () => {
          fetchPosts(); // auto refresh feed
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0D0D0D] to-[#121212] text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* SIDEBAR LEFT */}
      <Sidebar />

      {/* MAIN FEED */}
      <main className="ml-[260px] mr-[320px] pt-[90px]">
        <div className="max-w-3xl mx-auto p-6 space-y-6">

          {/* CREATE POST */}
          <CreatePost onPostCreated={fetchPosts} />

          {/* LOADING */}
          {loading && (
            <p className="text-[#AAAAAA]">Chargement des posts...</p>
          )}

          {/* EMPTY */}
          {!loading && posts.length === 0 && (
            <p className="text-[#AAAAAA]">Aucun post pour le moment</p>
          )}

          {/* POSTS */}
          {posts.map((post) => (
            <PostCard
              key={post.id}
              id={post.id}
              username={post.username}
              handle={post.handle}
              avatar={post.avatar}
              content={post.content}
              image={post.image}
              likes={post.likes ?? 0}
              comments={post.comments ?? 0}
              shares={post.shares ?? 0}
              refreshPosts={fetchPosts}
            />
          ))}
        </div>
      </main>

      {/* RIGHT PANEL */}
      <RightPanel />
    </div>
  );
}
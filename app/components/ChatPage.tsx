"use client";

import { Hash, Send, Phone, Video, MoreVertical } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ChatPage() {
  const rooms = [
    { id: 1, name: "général", icon: "💬", unread: 3, active: false },
    { id: 2, name: "dark-horizon", icon: "🎬", unread: 0, active: true },
    { id: 3, name: "tokyo-dreams", icon: "🎌", unread: 12, active: false },
    { id: 4, name: "silent-echo", icon: "🔪", unread: 0, active: false },
    { id: 5, name: "random", icon: "🎲", unread: 0, active: false },
  ];

  const members = [
    { name: "Sarah Chen", avatar: "SC", status: "online", role: "Scénariste Principal" },
    { name: "Marcus Wright", avatar: "MW", status: "online", role: "Co-auteur" },
    { name: "Elena Rodriguez", avatar: "ER", status: "online", role: "Script Doctor" },
    { name: "David Kim", avatar: "DK", status: "idle", role: "Producteur" },
    { name: "Alex Morrison", avatar: "AM", status: "offline", role: "Consultant" },
  ];

  // 🔥 STATE MESSAGES
  const [messages, setMessages] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  // 📥 CHARGER MESSAGES
  useEffect(() => {
    const fetchMessages = async () => {
      const { data } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: true });

      setMessages(data || []);
    };

    fetchMessages();
  }, []);

  // 📤 ENVOYER MESSAGE
  const sendMessage = async () => {
    if (!message) return;

    await supabase.from("messages").insert([
      {
        user: "User",
        content: message,
      },
    ]);

    setMessage("");
  };

  return (
    <div className="flex h-screen bg-gradient-to-b from-[#0D0D0D] to-[#121212] pt-[70px]">

      {/* LEFT ROOMS */}
      <div className="w-[280px] bg-[#0D0D0D] border-r border-[#222] flex flex-col">
        <div className="p-4 border-b border-[#222]">
          <h2 className="text-white font-bold text-lg">Projets</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {rooms.map((room) => (
            <div
              key={room.id}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer ${
                room.active
                  ? "bg-[#7B2EFF] text-white"
                  : "text-[#AAAAAA] hover:bg-[#1E1E1E] hover:text-white"
              }`}
            >
              <span className="text-xl">{room.icon}</span>
              <span className="font-medium">{room.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CHAT CENTER */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div className="h-16 bg-[#111111]/90 border-b border-[#222] px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Hash className="text-[#AAAAAA] w-6 h-6" />
            <h2 className="text-white font-bold">dark-horizon</h2>
          </div>

          <div className="flex gap-4 text-white">
            <Phone className="w-5 h-5" />
            <Video className="w-5 h-5" />
            <MoreVertical className="w-5 h-5" />
          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B2EFF] to-[#00BFFF] flex items-center justify-center text-white font-bold">
                {msg.user?.slice(0, 2).toUpperCase()}
              </div>

              <div>
                <p className="text-white font-semibold">{msg.user}</p>
                <p className="text-[#E0E0E0]">{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="p-4 border-t border-[#222] relative">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            type="text"
            placeholder="Écrire un message..."
            className="w-full h-12 bg-[#1E1E1E] rounded-lg px-4 pr-12 text-white"
          />

          <button
            onClick={sendMessage}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[#7B2EFF]"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* RIGHT MEMBERS */}
      <div className="w-[280px] bg-[#0D0D0D] border-l border-[#222] p-4">
        <h3 className="text-white font-bold mb-4">Membres</h3>

        {members.map((m) => (
          <div key={m.name} className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7B2EFF] to-[#00BFFF] flex items-center justify-center text-white">
              {m.avatar}
            </div>

            <div>
              <p className="text-white text-sm">{m.name}</p>
              <p className="text-[#AAAAAA] text-xs">{m.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
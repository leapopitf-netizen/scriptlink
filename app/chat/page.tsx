"use client";

import { useState } from "react";
import { Hash, Send, Phone, Video, MoreVertical } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      user: "Sarah Chen",
      avatar: "SC",
      time: "14:32",
      content: "J'ai terminé les dialogues de la scène 3.",
    },
    {
      id: 2,
      user: "Marcus Wright",
      avatar: "MW",
      time: "14:35",
      content: "Super travail !",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now(),
      user: "You",
      avatar: "YO",
      time: new Date().toLocaleTimeString().slice(0, 5),
      content: input,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput("");
  };

  return (
    <div className="flex h-screen bg-gradient-to-b from-[#0D0D0D] to-[#121212] pt-[70px]">

      {/* LEFT */}
      <div className="w-[250px] border-r border-[#222] p-4 text-white">
        <h2 className="font-bold mb-4">Rooms</h2>
        <p className="text-[#aaa]"># dark-horizon</p>
        <p className="text-[#aaa]"># general</p>
      </div>

      {/* CENTER CHAT */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div className="h-14 border-b border-[#222] flex items-center px-4 justify-between">
          <div className="flex items-center gap-2 text-white">
            <Hash />
            <span>dark-horizon</span>
          </div>

          <div className="flex gap-4 text-[#aaa]">
            <Phone />
            <Video />
            <MoreVertical />
          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white">
                {msg.avatar}
              </div>

              <div>
                <div className="text-white font-semibold text-sm">
                  {msg.user} <span className="text-[#777] text-xs">{msg.time}</span>
                </div>
                <p className="text-[#ccc]">{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="p-4 border-t border-[#222] flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 bg-[#1E1E1E] text-white px-4 py-2 rounded-lg outline-none"
            placeholder="Écrire un message..."
          />

          <button
            onClick={sendMessage}
            className="bg-purple-600 px-4 rounded-lg text-white"
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="w-[250px] border-l border-[#222] p-4 text-white">
        <h2 className="font-bold mb-4">Members</h2>
        <p className="text-[#aaa]">Sarah</p>
        <p className="text-[#aaa]">Marcus</p>
      </div>
    </div>
  );
}
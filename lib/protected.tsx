"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "./useUser";

export default function Protected({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // 🔥 IMPORTANT: ne rien faire pendant loading

    if (!user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="text-white p-10">
        Chargement session...
      </div>
    );
  }

  if (!user) return null;

  return <>{children}</>;
}
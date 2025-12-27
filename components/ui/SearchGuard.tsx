"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SearchGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q");

  useEffect(() => {
    if (!q || q.trim() === "") {
      router.replace("/");
    }
  }, [q, router]);

  if (!q || q.trim() === "") return null;

  return <>{children}</>;
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

export default function SearchBox() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const [value, setValue] = useState(query);

  useEffect(() => {
    setValue(query);
  }, [query]);

  const handleChange = (val: string) => {
    setValue(val);

    if (val.trim() === "") {
      router.replace("/");
      return;
    }

    router.replace(`/cari?q=${encodeURIComponent(val)}`);
  };

  const handleClear = () => {
    router.replace("/");
  };

  return (
    <div className="relative w-full">
      <input
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Cari buku..."
        className="w-full p-2 pr-10 border border-zinc-300 rounded-xl focus:border-green-500
    focus:ring-2 focus:ring-green-200
    focus:outline-none "
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

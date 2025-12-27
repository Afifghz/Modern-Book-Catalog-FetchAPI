import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import SearchBox from "../../ui/searchbox";

export default function BottomHeader() {
  return (
    <div className="flex items-center justify-between py-4 gap-4">
      {/* Logo */}
      <div>
        <a href="#">
          <Image src="/logo.svg" alt="ZiyadBooks Store" width={200} height={150} />
        </a>
      </div>

      {/* Search */}
      <div className="w-full flex justify-center items-center gap-2">
        <SearchBox />
      </div>

      {/* Shopping & Auth */}
      <div className="flex items-center gap-2">
        <ShoppingBag className="h-6 w-6 text-zinc-500" />
        <div className="hidden lg:flex h-6 w-px bg-gray-300 mx-4"></div>
        <div className="flex gap-2">
          <button className="text-sm font-semibold text-green-800 px-2.5 py-1.5 rounded-xl border border-teal-600">
            Masuk
          </button>
          <button className="hidden lg:flex text-sm font-semibold text-white px-2.5 py-1.5 rounded-xl bg-green-800">
            Daftar
          </button>
        </div>
      </div>
    </div>
  );
}

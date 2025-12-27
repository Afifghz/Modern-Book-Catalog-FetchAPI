import { PhoneCall, Headset, BadgeInfo } from "lucide-react";

export default function TopHeader() {
  return (
    <div className="hidden md:flex items-center justify-between py-2">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <PhoneCall className="h-4 w-4 text-zinc-500" />
          <span className="text-sm font-medium text-zinc-500">0271-727027</span>
        </div>
        <div className="flex items-center gap-1">
          <Headset className="h-4 w-4 text-zinc-500" />
          <span className="text-sm font-medium text-zinc-500">Customer Care</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-zinc-500">Promo</span>
        <span className="text-sm font-medium text-zinc-500">Ziyad News</span>
        <div className="flex items-center gap-1">
          <BadgeInfo className="h-4 w-4 text-zinc-500" />
          <span className="text-sm font-medium text-zinc-500">Petunjuk Penggunaan</span>
        </div>
      </div>
    </div>
  );
}

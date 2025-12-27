import { Product } from "@/lib/types/product";
import Image from "next/image";

type CardHeaderProps = Pick<
  Product,
  "title" | "thumbnail" | "discountPercentage"
>;

export default function CardHeader({
  title,
  thumbnail,
  discountPercentage,
}: CardHeaderProps) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-b from-green-100/20 to-green-200">
      <Image
        src={thumbnail}
        alt={title}
        fill
        className="object-cover transition-transform hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {discountPercentage && (
        <span className="absolute font-semibold left-2 top-2 rounded-full bg-red-100 px-2 py-1 text-sm text-red-500">
          -{Math.round(discountPercentage)}%
        </span>
      )}
    </div>
  );
}

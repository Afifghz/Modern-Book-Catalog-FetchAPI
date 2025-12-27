import { Product } from "@/lib/types/product";
import { Package } from "lucide-react";

type CardContentProps = Pick<
  Product,
  "title" | "brand" | "category" | "price" | "rating" | "discountPercentage"
>;
export default function CardContent({
  title,
  brand,
  category,
  price,
  discountPercentage,
}: CardContentProps) {
  const hasDiscount =
    typeof discountPercentage === "number" && discountPercentage > 0;

  const discountedPrice = hasDiscount
    ? price - price * (discountPercentage / 100)
    : price;
  return (
    <div className="py-2">
      <h3 className="line-clamp-2 font-semibold text-lg text-ellipsis whitespace-nowrap">
        {title}
      </h3>

      <div className="mt-1 text-sm text-gray-500 flex items-start gap-1">
        <p className="font-medium flex items-start gap-1 line-clamp-2">
          <Package className="mt-0.5 w-4 h-4 shrink-0" />
          <span className="leading-snug">{brand}</span>
        </p>

        <span className="shrink-0">•</span>

        <span className="shrink-0 py-0.5 px-2.5 bg-green-100 text-green-500 rounded-full">
          {category}
        </span>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <p className="text-base font-semibold text-gray-900">
          <span className="text-xs font-normal">Rp</span>{" "}
          {discountedPrice.toLocaleString("id-ID")}
        </p>

        {hasDiscount && (
          <>
            <p className="text-sm text-zinc-400 line-through">
              {price.toLocaleString("id-ID")}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

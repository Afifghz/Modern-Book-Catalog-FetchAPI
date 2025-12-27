import { Product } from "@/lib/types/product";
import { Star } from "lucide-react";

type CardFooterProps = Pick<Product, "rating" | "reviews">;
export default function CardFooter({ rating, reviews }: CardFooterProps) {
  const totalReviews = reviews?.length ?? 0;
  return (
    <div className="text-sm">
      <div className="flex  items-center">
        <Star className="inline-block h-4 w-4 mr-1 text-yellow-500" />
        <p className="text-gray-600 ">
          {rating} ({totalReviews})
        </p>
      </div>
    </div>
  );
}

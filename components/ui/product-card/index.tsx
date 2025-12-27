import Link from "next/link";
import { Product } from "@/lib/types/product";
import CardRoot from "./CardRoot";
import CardHeader from "./CartHeader";
import CardContent from "./CartContent";
import CardFooter from "./CartFooter";

type CardProductProps = Pick<Product,
  | "id"
  | "title"
  | "thumbnail"
  | "discountPercentage"
  | "brand"
  | "category"
  | "price"
  | "rating"
  | "reviews"
>;


export default function ProductCard({ product }: { product: CardProductProps }) {
  return (
    <Link href={`/products/${product.id}`}>
      <CardRoot>
        <CardHeader
          title={product.title}
          thumbnail={product.thumbnail}
          discountPercentage={product.discountPercentage}
        />

        <CardContent
          title={product.title}
          brand={product.brand}
          category={product.category}
          price={product.price}
          rating={product.rating}
          discountPercentage={product.discountPercentage}
        />

        <CardFooter
          rating={product.rating}
          reviews={product.reviews}
        />
      </CardRoot>
    </Link>
  );
}

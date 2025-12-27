import ProductCard from "@/components/ui/product-card/index";
import { Product } from "@/lib/types/product";

interface Props {
  products: Product[];
}

export default function ProductList({ products }: Props) {
  return (
    <section className="w-full grid grid-cols-1 gap-4 md:grid-cols-4">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          product={item}
        />
      ))}
    </section>
  );
}

import { getProducts } from "@/lib/api/getProducts";
import ProductGrid from "@/components/features/section-product";
import SearchGuard from "@/components/ui/SearchGuard";

export default async function SearchPage() {
  const products = await getProducts();

  return (
    <SearchGuard>
      <ProductGrid products={products} />
    </SearchGuard>
  );
}

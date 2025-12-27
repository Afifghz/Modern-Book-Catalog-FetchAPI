import { getProducts } from "@/lib/api/getProducts";
import ProductGrid from "@/components/features/section-product";
import { mapCategories } from "@/lib/utils/mapCategories";
import CategorySection from "@/components/features/section-category/index";
import HeroSlider from "@/components/features/hero-slider";

export default async function Home() {
  const products = await getProducts();
  const categories = mapCategories(products);

  return (
    <div className="flex flex-col">
      <HeroSlider />
      <CategorySection categories={categories} />
      
      <ProductGrid products={products} />
    </div>
  );
}

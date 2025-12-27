// components/ui/category/CategorySection.tsx
import CategoryCard from "@/components/ui/category-card/index";
import { CategoryItem } from "@/lib/utils/mapCategories";

export default function CategorySection({
  categories,
}: {
  categories: CategoryItem[];
}) {
  return (
    <section className="container mx-auto relative z-10 -mt-10 md:-mt-20 mb-12">
      <div className="container mx-auto p-4 md:p-6 w-[90%] bg-white rounded-xl">
        <div className="flex gap-4 overflow-x-auto md:grid md:grid-cols-3 lg:grid-cols-5 items-center">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.name}
              icon={<cat.icon />}
              label={cat.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

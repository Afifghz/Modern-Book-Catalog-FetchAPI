// lib/utils/mapCategories.ts
import { CATEGORY_ICON_POOL } from "@/lib/data/categoty-icon";
import { LucideIcon } from "lucide-react";
import { Product } from "../types/product";

export type CategoryItem = {
  name: string;
  icon: LucideIcon ;
};

export function mapCategories(products: Product[]): CategoryItem[] {
  const uniqueCategories = Array.from(
    new Set(products.map((p) => p.category))
  );

  return uniqueCategories.map((category) => {
    const hash =
      category
        .split("")
        .reduce((acc, char) => acc + char.charCodeAt(0), 0) %
      CATEGORY_ICON_POOL.length;

    return {
      name: category,
      icon: CATEGORY_ICON_POOL[hash],
    };
  });
}

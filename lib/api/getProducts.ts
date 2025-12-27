import { Product } from "@/lib/types/product";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products?limit=12", {
    next: { revalidate: 60 },
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();
  return data.products;
}

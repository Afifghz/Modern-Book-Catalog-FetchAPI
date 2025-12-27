"use client";

import Image from "next/image";
import ProductList from "../../ui/product-list";
import { Product } from "@/lib/types/product";
import { useSearchParams } from "next/navigation";

export default function ProductGrid({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const keyword = searchParams.get("q")?.toLowerCase() ?? "";

  const title = keyword ? `Hasil Pencarian: "${keyword}"` : "Produk Untuk Anda";

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(keyword)
  );

  if (filteredProducts.length === 0) {
    return (
      <div>
        <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
        <div className="flex flex-col items-center justify-center gap-2">
          <Image src="/not-found.svg" alt="empty" width={300} height={300} />
          <p className="text-zinc-500 font-semibold text-lg text-center">
            Produk tidak ditemukan
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
      <ProductList products={filteredProducts} />
    </>
  );
}

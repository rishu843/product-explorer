import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products = [], onOpen }) {
  if (!products.length) return <p className="p-4 text-center">No products found.</p>;
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onOpen={onOpen} />
      ))}
    </div>
  );
}

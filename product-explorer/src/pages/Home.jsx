import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts, fetchProductsByCategory } from "../api/product.js";
import ProductGrid from "../components/ProductGrid.jsx";
import ProductDetailModal from "../components/ProductDetailModal.jsx";
import Filters from "../components/Filters.jsx";
import SortControls from "../components/SortControls.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function Home() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState(null);
  const [sort, setSort] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const limit = 12;
  const skip = (page - 1) * limit;

  const queryKey = ["products", category, page];
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey,
    queryFn: () => (category ? fetchProductsByCategory(category, { limit, skip }) : fetchProducts({ limit, skip })),
    keepPreviousData: true
  });

  useEffect(() => {
    // reset page when category changes
    setPage(1);
  }, [category]);

  const sortProducts = (products = []) => {
    if (sort === "price-asc") return [...products].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...products].sort((a, b) => b.price - a.price);
    if (sort === "title-asc") return [...products].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "title-desc") return [...products].sort((a, b) => b.title.localeCompare(a.title));
    return products;
  };

  return (
    <div>
      <Filters selected={category} onChange={setCategory} />
      <SortControls value={sort} onChange={setSort} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage retry={refetch} />}
      {data && (
        <>
          <ProductGrid products={sortProducts(data.products)} onOpen={setSelectedId} />
          <Pagination page={page} total={data.total} limit={limit} onChange={setPage} />
        </>
      )}
      <ProductDetailModal id={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
}

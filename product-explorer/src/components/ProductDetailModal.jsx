import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProductsById } from "../api/product.js";
import { motion } from "framer-motion";

export default function ProductDetailModal({ id, onClose }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductsById(id),
    enabled: !!id
  });

  if (!id) return null;

  return (
    <motion.div className="fixed inset-0 bg-black/50 flex justify-center items-center z-20" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg shadow-lg p-6 w-[92%] max-w-xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500">✕</button>
        {isLoading && <p>Loading...</p>}
        {isError && <p className="text-red-500">Error loading product.</p>}
        {data && (
          <div>
            <img src={data.images?.[0]} alt={data.title} className="w-full h-56 object-cover rounded" />
            <h2 className="text-lg font-bold mt-3">{data.title}</h2>
            <p className="text-gray-600 mt-1">{data.description}</p>
            <div className="mt-3 flex gap-4">
              <p className="font-semibold">Price: ${data.price}</p>
              <p>Stock: {data.stock}</p>
              <p>Brand: {data.brand}</p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
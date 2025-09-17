import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/product.js";

export default function Filters({ selected, onChange }) {
  const { data: categories = [], isLoading } = useQuery({ 
    queryKey: ["categories"], 
    queryFn: fetchCategories 
  });

  if (isLoading) return <p className="p-2">Loading categories...</p>;

  return (
    <div className="max-w-6xl mx-auto flex flex-wrap gap-2 p-4">
      <button 
        onClick={() => onChange(null)} 
        className={`px-3 py-1 rounded ${
          selected === null ? "bg-blue-600 text-white" : "bg-gray-200"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button 
          key={cat.slug} 
          onClick={() => onChange(cat.slug)} 
          className={`px-3 py-1 rounded ${
            selected === cat.slug ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {cat.name} 
        </button>
      ))}
    </div>
  );
}
import React from "react";

export default function SortControls({ value, onChange }) {
  return (
    <div className="max-w-6xl mx-auto flex gap-2 p-4">
      <select value={value} onChange={(e) => onChange(e.target.value)} className="border rounded p-1">
        <option value="">Sort by</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="title-asc">Title: A-Z</option>
        <option value="title-desc">Title: Z-A</option>
      </select>
    </div>
  );
}

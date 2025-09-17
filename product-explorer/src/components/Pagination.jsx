import React from "react";

export default function Pagination({ page, total, limit, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return (
    <div className="max-w-6xl mx-auto flex justify-center items-center gap-4 p-4">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Prev</button>
      <span>Page {page} / {totalPages}</span>
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Next</button>
    </div>
  );
}

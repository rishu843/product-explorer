import React from "react";

export default function ErrorMessage({ retry }) {
  return (
    <div className="p-4 text-center text-red-600">
      Error fetching data. <button onClick={retry} className="underline">Retry</button>
    </div>
  );
}

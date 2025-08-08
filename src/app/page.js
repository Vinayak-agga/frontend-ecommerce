"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products")
      .then(res => {
        console.log("API Response:", res.data);
        setProducts(Array.isArray(res.data) ? res.data : res.data.products || res.data.data || []);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p._id} className="border p-4 rounded bg-white flex flex-col items-center">
            <img src={p.image || "/file.svg"} alt={p.name} className="w-32 h-32 object-cover mb-2" />
            <h2 className="text-lg font-semibold mb-1">{p.name}</h2>
            <p className="mb-2">{p.price} ₹</p>
            <div className="flex gap-2">
              <a href={`/products/${p._id}`} className="px-3 py-1 bg-blue-500 text-white rounded">View Details</a>
              <button className="px-3 py-1 bg-green-500 text-white rounded" disabled>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

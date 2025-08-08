"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p._id} className="border p-4 rounded bg-white">
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p>{p.price} ₹</p>
          </div>
        ))}
      </div>
    </main>
  );
}

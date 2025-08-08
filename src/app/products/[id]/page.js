"use client";
import { useEffect, useState, useContext } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import { CartContext } from "@/context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <main className="p-6 flex flex-col items-center">
      <img src={product.image || "/file.svg"} alt={product.name} className="w-64 h-64 object-cover mb-4" />
      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      <p className="mb-2">{product.price} ₹</p>
      <p className="mb-2">{product.description}</p>
      <p className="mb-4">Category: {product.category}</p>
      <button className="px-4 py-2 bg-green-500 text-white rounded" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </main>
  );
}

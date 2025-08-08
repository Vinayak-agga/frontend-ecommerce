"use client";
"use client";
import { useContext } from "react";
import { CartContext } from "@/context/CartContext";

export default function CartPage() {
  const { cart, updateQty, removeFromCart } = useContext(CartContext);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4 mb-6">
          {cart.map(item => (
            <div key={item._id} className="border p-4 rounded flex items-center gap-4">
              <img src={item.image || "/file.svg"} alt={item.name} className="w-16 h-16 object-cover" />
              <div className="flex-1">
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p>{item.price} ₹</p>
                <input type="number" min={1} value={item.qty} onChange={e => updateQty(item._id, Number(e.target.value))} className="border px-2 py-1 w-16" />
                <button className="ml-2 px-2 py-1 bg-red-500 text-white rounded" onClick={() => removeFromCart(item._id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="text-xl font-bold mb-4">Subtotal: {subtotal} ₹</div>
      {cart.length > 0 && (
        <a href="/checkout" className="px-4 py-2 bg-blue-500 text-white rounded">Proceed to Checkout</a>
      )}
    </main>
  );
}

"use client";
"use client";
import { useContext, useState } from "react";
import { CartContext } from "@/context/CartContext";
import api from "@/lib/api";

export default function CheckoutPage() {
  const { cart } = useContext(CartContext);
  const [shipping, setShipping] = useState({ name: "", address: "", city: "", zip: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleChange = e => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handleOrder = async () => {
    setLoading(true);
    try {
      await api.post("/orders", { shipping, items: cart });
      setSuccess(true);
    } catch (err) {
      alert("Order failed");
    }
    setLoading(false);
  };

  if (success) return <main className="p-6"><h1 className="text-2xl font-bold mb-4">Order Placed!</h1><p>Thank you for your purchase.</p></main>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <form className="mb-6 space-y-2">
        <input name="name" value={shipping.name} onChange={handleChange} placeholder="Name" className="border px-2 py-1 w-full" />
        <input name="address" value={shipping.address} onChange={handleChange} placeholder="Address" className="border px-2 py-1 w-full" />
        <input name="city" value={shipping.city} onChange={handleChange} placeholder="City" className="border px-2 py-1 w-full" />
        <input name="zip" value={shipping.zip} onChange={handleChange} placeholder="ZIP" className="border px-2 py-1 w-full" />
      </form>
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2">Order Summary</h2>
        {cart.map(item => (
          <div key={item._id} className="mb-1">
            {item.name} x {item.qty} = {item.price * item.qty} ₹
          </div>
        ))}
        <div className="text-xl font-bold mt-2">Subtotal: {subtotal} ₹</div>
      </div>
      <button type="button" className="px-4 py-2 bg-green-500 text-white rounded" onClick={handleOrder} disabled={loading}>
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </main>
  );
}

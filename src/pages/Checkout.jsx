import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price, 0);
  const tax = total * 0.15;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>

      <p>Subtotal: ₹{total.toFixed(2)}</p>
      <p>Tax: ₹{tax.toFixed(2)}</p>
      <h2>Total: ₹{(total + tax).toFixed(2)}</h2>
      <button>Place Order</button>
    </div>
  );
}

export default Checkout;
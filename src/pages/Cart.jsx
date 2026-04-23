import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={styles.card}>
            <img src={item.thumbnail || item.image} alt={item.title} style={styles.image} />
            <div style={{ flex: 1 }}>
              <h3>{item.title}</h3>
              <p>${item.price} × {item.quantity} = <strong>${(item.price * item.quantity).toFixed(2)}</strong></p>
            </div>
            <div style={styles.qtyControls}>
              <button onClick={() => updateQuantity(item.id, -1)} style={styles.qtyBtn}>−</button>
              <span style={styles.qtyDisplay}>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, +1)} style={styles.qtyBtn}>+</button>
            </div>
            <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>
              Remove
            </button>
          </div>
        ))
      )}
      <h2 style={{ marginTop: "20px" }}>Total: ${total.toFixed(2)}</h2>
      <Link to="/checkout">
        <button style={styles.checkoutBtn}>Proceed to Checkout</button>
      </Link>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "15px",
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "10px"
  },
  image: {
    width: "80px",
    height: "80px",
    objectFit: "contain"
  },
  qtyControls: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  qtyBtn: {
    width: "32px",
    height: "32px",
    fontSize: "18px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    background: "#f5f5f5",
    cursor: "pointer"
  },
  qtyDisplay: {
    fontSize: "16px",
    fontWeight: "bold",
    minWidth: "24px",
    textAlign: "center"
  },
  removeBtn: {
    padding: "8px 12px",
    border: "none",
    background: "#e00",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer"
  },
  checkoutBtn: {
    marginTop: "10px",
    padding: "10px 20px",
    border: "none",
    background: "#222",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px"
  }
};

export default Cart;
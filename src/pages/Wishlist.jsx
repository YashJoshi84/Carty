import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <button onClick={() => removeFromWishlist(item.id)} style={{ marginTop: "10px", padding: "8px 12px", border: "none", background: "#222", color: "#fff", cursor: "pointer" }} >
              Dislike 💔
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;
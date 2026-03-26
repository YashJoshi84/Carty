import { createContext, useState } from "react";
import { toast } from "react-toastify";

// Create context
export const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    toast.success("Item added to cart");
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0) //this remoes the item as soon as it becomes 0
    );
  };

  const addToWishlist = (product) => {
    setWishlist([...wishlist, product]);  
    toast.success("Added to wishlist!");
  };
  
  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    toast.error("Item removed from cart!");
  };
  const removeFromWishlist = (id) => {
    const updatedCart = wishlist.filter((item) => item.id !== id);
    setWishlist(updatedCart);
    toast.error("Item removed from wishlist!");
  };

  return (
    <CartContext.Provider value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        wishlist,
        addToWishlist,
        removeFromWishlist
    }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
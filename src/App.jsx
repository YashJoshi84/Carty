import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Navbar from "./Components/Navbar";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



//“react-router-dom is a library used to implement client-side routing in React applications.
// It allows navigation between different components without reloading the page, making the app faster and smoother.”

function App() {
  console.log(ToastContainer);
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Navbar /> {/*Navbar is placed outside Routes so it remains persistent across all pages.*/}


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
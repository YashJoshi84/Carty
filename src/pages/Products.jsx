import { useEffect, useState } from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";      
import useDebounce from "../hooks/useDebounce";      

import { getProducts } from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");  

//   const context = useContext(CartContext);
//   const addToCart = context.addToCart;  instead of the next line obj destructuring i could have wrote this
  const { addToCart } = useContext(CartContext);

  const { addToWishlist } = useContext(CartContext);  


  
  useEffect(() => {
    getProducts().then((res) => setProducts(res.data.products || res.data));
  }, []);

    const filteredProducts = products
      .filter((item) =>
        item.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
      .filter((item) =>
        category === "all" ? true : item.category === category
      );

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        return 0;
    });
  
  return (
  <div style={{ padding: "20px" }}>
    <h1>Products</h1>

    <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{ padding: "10px", width: "100%", marginBottom: "20px" }}
    />


    <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    style={{ padding: "10px", marginBottom: "20px" }}
    >   
    <option value="all">All</option>
    {[...new Set(products.map(p => p.category))].map(cat => (
      <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}</option>
    ))}
    </select>

    <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        style={{ padding: "10px", marginLeft: "10px" }}
    >
    <option value="">Sort</option>
    <option value="low">Price: Low to High</option>
    <option value="high">Price: High to Low</option>
    </select>

    <div style={styles.grid}>
      {sortedProducts.map((item) => (
        <Link key={item.id} to={`/products/${item.id}`} style={{ textDecoration: "none", color: "black" }}>
          <div style={styles.card}>
            <img src={item.thumbnail || item.image} alt={item.title} style={styles.image} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <p style={styles.rating}>
              {"⭐".repeat(Math.round(item.rating?.rate || item.rating || 0))} {item.rating?.rate || item.rating}
            </p>
            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(item); }} style={styles.button}>
               Add to Cart
            </button>
            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToWishlist(item); }} style={styles.button}>
              ❤️ Wishlist
            </button>
          </div>
        </Link>
      ))}
    </div>
  </div>

);
}

const styles = {

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "20px"
  },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100px",
    height: "100px",
    objectFit: "contain"
  },
  rating: {
    fontSize: "13px",
    color: "#555",
    margin: "6px 0"
  },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    border: "none",
    background: "#222",
    color: "#fff",
    cursor: "pointer"
  }
};

export default Products;
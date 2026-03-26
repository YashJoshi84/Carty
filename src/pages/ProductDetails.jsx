import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then((res) => setProduct(res.data));
  }, [id]);
// Why dependency [id]?
// “So it refetches data when ID changes.”

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <img src={product.image} alt={product.title} width="200" />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>₹{product.price}</h3>
      <p>{"⭐".repeat(Math.round(product.rating.rate))} {product.rating.rate} &nbsp;({product.rating.count} reviews)</p>
      <p>Category: {product.category}</p>
    </div>
  );
}

export default ProductDetails;

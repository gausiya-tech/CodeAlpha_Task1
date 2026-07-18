
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        const item = res.data.find(
          (p) => p.id === Number(id)
        );
        setProduct(item);
      });
  }, [id]);

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="details-page">
      <div className="details-card">

        <img
          src={product.image}
          alt={product.name}
        />

        <div className="details-info">

          <h1>{product.name}</h1>

          <h2>₹{product.price}</h2>

          <p>⭐ {product.rating}</p>

          <p className="discount">
            {product.discount}
          </p>

          <p>
            This is a premium quality electronic
            product with excellent performance,
            stylish design, and reliable durability.
          </p>

          <button
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <br />
          <br />

          <Link to="/">
            ← Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
}

export default ProductDetails;


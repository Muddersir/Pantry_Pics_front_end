import { useState } from "react";
import { useCart } from "../context/CartContext";
const { addToCart } = useCart();

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  
  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  return (
    <div style={styles.card}>
      <img src={product.thumbnail} style={styles.image} />

      <h4>{product.title}</h4>

      {/* ⭐ Rating */}
      <p style={{ color: "#f39c12" }}>
        ⭐ {product.rating}
      </p>

      <p style={styles.price}>${product.price}</p>

      <button
        style={{
          ...styles.btn,
          background: added ? "#2ecc71" : "#27ae60",
          transform: added ? "scale(1.1)" : "scale(1)",
        }}
        onClick={handleAdd}
      >
        {added ? "✔ Added" : "Add to Cart"}
      </button>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: 16,
    borderRadius: 12,
    textAlign: "center",
    boxShadow: "0 8px 16px rgba(0,0,0,0.08)",
  },
  image: {
    height: 150,
    width: "100%",
    objectFit: "cover",
    borderRadius: 10,
  },
  price: {
    fontWeight: "bold",
    color: "#27ae60",
  },
  btn: {
    marginTop: 10,
    padding: "8px 14px",
    border: "none",
    color: "#fff",
    borderRadius: 20,
    cursor: "pointer",
    transition: "all 0.3s",
  },
};

export default ProductCard;



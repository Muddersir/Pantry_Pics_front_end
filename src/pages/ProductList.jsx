


import { useEffect, useState } from "react";
import { getAllProducts } from "../api/product.api";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart(); // ✅ Get addToCart from context

  useEffect(() => {
    getAllProducts().then((res) => {
      setProducts(res.products);
      setLoading(false);
    });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🛍 Our Products</h1>

      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p.id} style={styles.card} className="product-card">
            <img src={p.thumbnail} style={styles.image} />

            <h3>{p.title}</h3>
            <p style={styles.price}>${p.price}</p>
            <p style={styles.rating}>⭐ {p.rating}</p>

            {/* Add-to-Cart Button */}
            <button
              className="cart-btn"
              onClick={() => addToCart(p)}
              style={styles.cartBtn}
            >
              🛒 Add to Cart
            </button>

            <Link to={`/products/${p.id}`} style={styles.btn}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

// ✅ Styles
const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    background: "linear-gradient(to right, #f8fafc, #eef2ff)",
  },
  title: {
    textAlign: "center",
    marginBottom: 40,
    fontSize: 32,
    color: "#1f2937",
  },
  grid: {
    maxWidth: 1200,
    margin: "auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: 25,
  },
  card: {
    background: "#fff",
    borderRadius: 15,
    padding: 20,
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    transition: "transform 0.3s, box-shadow 0.3s",
  },
  image: {
    height: 180,
    objectFit: "contain",
    marginBottom: 10,
  },
  price: {
    color: "#16a34a",
    fontWeight: "bold",
    fontSize: 18,
  },
  rating: {
    color: "#f59e0b",
    marginBottom: 10,
  },
  btn: {
    display: "inline-block",
    padding: "10px 18px",
    background: "#4f46e5",
    color: "#fff",
    borderRadius: 20,
    textDecoration: "none",
    fontSize: 14,
    marginTop: 10,
  },
  cartBtn: {
    marginTop: 10,
    padding: "10px 18px",
    width: "100%",
    borderRadius: 20,
    border: "none",
    background: "#22c55e",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "transform 0.2s, background 0.2s",
  },
};

export default ProductList;

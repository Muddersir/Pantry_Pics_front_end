import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <div style={styles.center}>
        <h2>Your cart is empty 🛒</h2>
        <Link to="/products">Go Shopping</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>Your Cart</h1>

      {cart.map((item) => (
        <div key={item.id} style={styles.item}>
          <img src={item.thumbnail} style={styles.image} />
          <div>
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h2>Total: ${total}</h2>

      <Link to="/checkout" style={styles.checkoutBtn}>
        Proceed to Checkout
      </Link>
    </div>
  );
};

const styles = {
  center: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    maxWidth: 800,
    margin: "40px auto",
    padding: 20,
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    marginBottom: 15,
    background: "#fff",
    padding: 15,
    borderRadius: 8,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: 80,
    borderRadius: 6,
  },
  checkoutBtn: {
    display: "inline-block",
    marginTop: 20,
    padding: "10px 20px",
    background: "#27ae60",
    color: "#fff",
    borderRadius: 6,
    textDecoration: "none",
  },
};

export default Cart;

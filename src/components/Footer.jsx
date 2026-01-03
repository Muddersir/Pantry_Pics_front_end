import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Brand */}
        <div>
          <h2 style={styles.logo}>Pantry Pics 🛒</h2>
          <p style={styles.text}>
            Your trusted online grocery store. Fresh, fast & affordable.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4>Quick Links</h4>
          <ul style={styles.list}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4>Help</h4>
          <ul style={styles.list}>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Support</li>
          </ul>
        </div>
      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} Pantry Pics. All rights reserved.
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: "#0f172a",
    color: "#e5e7eb",
    marginTop: 50,
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 30,
    padding: "40px 60px",
  },
  logo: {
    color: "#22c55e",
    marginBottom: 10,
  },
  text: {
    maxWidth: 280,
    fontSize: 14,
    lineHeight: 1.6,
  },
  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: 2,
  },
  bottom: {
    textAlign: "center",
    padding: 15,
    borderTop: "1px solid #1e293b",
    fontSize: 14,
  },
};

export default Footer;

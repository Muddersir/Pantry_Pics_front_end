import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      {/* Logo */}
      <div style={styles.logo}>
        <Link to="/" style={styles.logoText}>
          🛒 Pantry Pics
        </Link>
      </div>

      {/* Desktop Links */}
      <div style={styles.desktopLinks}>
        <NavLinks />
      </div>

      {/* Hamburger Icon */}
      <div style={styles.hamburger} onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={styles.mobileMenu}>
          <NavLinks close={() => setOpen(false)} />
        </div>
      )}
    </nav>
  );
};

const NavLinks = ({ close }) => (
  <>
    <Link to="/" style={styles.link} onClick={close}>Home</Link>
    <Link to="/products" style={styles.link} onClick={close}>Products</Link>
    <Link to="/cart" style={styles.link} onClick={close}>Cart</Link>
    <Link to="/login" style={styles.loginBtn} onClick={close}>Login</Link>
  </>
);

const styles = {
  nav: {
    height: "70px",
    background: "linear-gradient(90deg, #2ecc71, #27ae60)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logoText: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#fff",
    textDecoration: "none",
  },
  desktopLinks: {
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
  },
  loginBtn: {
    background: "#fff",
    color: "#27ae60",
    padding: "6px 14px",
    borderRadius: "20px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  hamburger: {
    display: "none",
    fontSize: "26px",
    color: "#fff",
    cursor: "pointer",
  },
  mobileMenu: {
    position: "absolute",
    top: "70px",
    left: 0,
    width: "100%",
    background: "#27ae60",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    padding: "20px 0",
  },
};

/* 👇 Responsive logic */
const mediaQuery = window.matchMedia("(max-width: 768px)");
if (mediaQuery.matches) {
  styles.desktopLinks.display = "none";
  styles.hamburger.display = "block";
}

export default Navbar;

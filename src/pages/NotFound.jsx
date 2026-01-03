import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.code}>404</h1>
        <h2 style={styles.title}>Oops! Page Not Found</h2>
        <p style={styles.subtitle}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" style={styles.btn}>
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #c2fba6ff, #bef58dff)",
    padding: 20,
  },
  card: {
    textAlign: "center",
    background: "rgba(255, 255, 255, 0.95)",
    padding: 40,
    borderRadius: 20,
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    maxWidth: 500,
  },
  code: {
    fontSize: 96,
    fontWeight: "bold",
    color: "#111111ff",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 25,
  },
  btn: {
    display: "inline-block",
    padding: "12px 30px",
    background: "#0e0e0eff",
    color: "#fff",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default NotFound;

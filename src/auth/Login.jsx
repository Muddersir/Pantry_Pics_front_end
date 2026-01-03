import { useState } from "react";
import { loginUser } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("kminchelle");
  const [password, setPassword] = useState("0lelplR");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser({ username, password });
      login(data);
      navigate("/");
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.subtitle}>Login to your account</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
          <button style={styles.btn}>Login</button>
        </form>

        <p style={styles.footerText}>
          Don't have an account?{" "}
          <Link to="/register" style={styles.signUpBtn}>
            Sign Up
          </Link>
        </p>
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
    background: "linear-gradient(135deg, #f7f8faff, #93f778ff)",
    padding: 20,
  },
  card: {
    width: 360,
    padding: 40,
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    textAlign: "center",
    animation: "fadeIn 0.5s ease-in-out",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
    color: "#555",
  },
  error: {
    color: "#e74c3c",
    marginBottom: 10,
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    width: "100%",
    padding: 12,
    margin: "10px 0",
    borderRadius: 10,
    border: "1px solid #ccc",
    outline: "none",
    fontSize: 14,
    transition: "0.2s",
  },
  btn: {
    padding: "12px 40px",
    margin: "20px auto 0 auto",
    display: "block",
    borderRadius: 10,
    border: "none",
    background: "#50a24f",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: 16,
    transition: "0.3s",
  },
  footerText: {
    marginTop: 20,
    fontSize: 13,
    color: "#777",
  },
  signUpBtn: {
    display: "inline-block",
    padding: "8px 20px",
    marginLeft: 5,
    background: "#0e0e0eff",
    color: "#fff",
    borderRadius: 10,
    textDecoration: "none",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default Login;


const Home = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1542838132-92c53300491e')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.85)",
          padding: "40px",
          borderRadius: "10px",
          textAlign: "center",
        }}
      >
        <h1>Welcome to Pantry Pics!</h1>
        <p>Fresh groceries delivered to your door!</p>
      </div>
    </div>
  );
};

export default Home;

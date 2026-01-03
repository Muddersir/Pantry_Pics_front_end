const CategorySidebar = ({ categories, active, onSelect }) => {
  return (
    <div style={styles.sidebar}>
      <h3>Categories</h3>
      {categories.map((cat) => (
        <p
          key={cat}
          style={{
            ...styles.item,
            background: active === cat ? "#27ae60" : "transparent",
            color: active === cat ? "#fff" : "#333",
          }}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </p>
      ))}
    </div>
  );
};

const styles = {
  sidebar: {
    width: "200px",
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
  },
  item: {
    cursor: "pointer",
    padding: "6px 10px",
    borderRadius: "6px",
  },
};

export default CategorySidebar;

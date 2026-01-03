import { useEffect, useState } from "react";
import { getSellerProducts } from "../../api/seller.api";

const SellerDashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getSellerProducts().then(setProducts);
  }, []);

  return (
    <div className="p-5">
      <h1>Seller Products</h1>
      {products.map(p => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
};

export default SellerDashboard;

import { useParams } from "react-router-dom";
import { getProductById } from "../api/product.api";
import { useEffect, useState } from "react";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-5">
      <img src={product.thumbnail} className="w-64" />
      <h1 className="text-xl font-bold">{product.title}</h1>
      <p>{product.description}</p>
      <p className="font-semibold">${product.price}</p>
    </div>
  );
};

export default ProductDetail;

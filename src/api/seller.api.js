import api from "./axios";

export const getSellerProducts = async () => {
  const res = await api.get("/products?limit=10");
  return res.data.products;
};

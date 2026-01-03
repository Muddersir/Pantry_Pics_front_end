import api from "./axios";

export const getCart = async (userId = 1) => {
  const res = await api.get(`/carts/user/${userId}`);
  return res.data.carts[0];
};

export const initiatePayment = async (amount) => {
  return {
    payment_url: "https://sandbox.sslcommerz.com/gwprocess/v4/gw.php",
    tran_id: Date.now(),
    amount,
  };
};

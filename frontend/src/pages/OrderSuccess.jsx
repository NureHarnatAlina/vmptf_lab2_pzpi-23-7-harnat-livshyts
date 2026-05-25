import { Link, useLocation } from "react-router-dom";

const OrderSuccess = () => {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <section className="container success-card">
      <h1>Order confirmed</h1>
      <p>
        Your order is now being prepared. We will email the receipt shortly.
      </p>
      {orderId && <p className="muted">Order reference: {orderId}</p>}
      <Link className="btn" to="/">
        Continue shopping
      </Link>
    </section>
  );
};

export default OrderSuccess;

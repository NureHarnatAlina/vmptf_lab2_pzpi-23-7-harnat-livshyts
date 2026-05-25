import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../api/orders";
import { useCart } from "../context/CartContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
};

const Checkout = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { cart, refreshCart } = useCart();
  const { notify } = useToast();
  const navigate = useNavigate();

  const summary = useMemo(() => cart.totalPrice.toFixed(2), [cart.totalPrice]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.includes("@")) nextErrors.email = "Email is invalid";
    if (form.phone.trim().length < 7) nextErrors.phone = "Phone is invalid";
    if (form.address.trim().length < 5)
      nextErrors.address = "Address is too short";
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    const { data, error } = await createOrder({
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
    });

    if (error) {
      notify(error, "error");
      setSubmitting(false);
      return;
    }

    notify("Order placed successfully", "success");
    await refreshCart();
    navigate("/order-success", { state: { orderId: data.data._id } });
    setSubmitting(false);
  };

  return (
    <section className="container checkout-grid">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        <p className="muted">
          Enter your delivery details to finalize the order.
        </p>

        <label>
          Full name
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>
        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </label>
        <label>
          Address
          <textarea
            name="address"
            rows="3"
            value={form.address}
            onChange={handleChange}
          />
          {errors.address && <span className="error">{errors.address}</span>}
        </label>

        <button
          className="btn"
          type="submit"
          disabled={submitting || !cart.items.length}
        >
          {submitting ? "Placing order..." : "Place order"}
        </button>
      </form>

      <aside className="summary-card">
        <h3>Order summary</h3>
        <div className="summary-row">
          <span>Items</span>
          <span>{cart.items.length}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span className="price">${summary}</span>
        </div>
      </aside>
    </section>
  );
};

export default Checkout;

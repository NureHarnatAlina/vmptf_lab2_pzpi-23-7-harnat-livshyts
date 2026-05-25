import { Link } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import QuantitySelector from "../components/QuantitySelector.jsx";
import { useCart } from "../context/CartContext.jsx";

const Cart = () => {
  const { cart, isLoading, updateItem, removeItem } = useCart();

  if (isLoading) {
    return <Loader label="Loading cart" />;
  }

  if (!cart.items.length) {
    return (
      <section className="container">
        <EmptyState
          title="Your cart is empty"
          subtitle="Add a few pieces to start the checkout flow."
          action={
            <Link className="btn" to="/">
              Browse products
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <section className="container cart-grid">
      <div className="cart-items">
        {cart.items.map((item) => (
          <div key={item.productId} className="cart-item">
            <div className="cart-item-info">
              <span className="cart-label">Product</span>
              <p>{item.title || "Selected item"}</p>
              {item.category && <span className="muted">{item.category}</span>}
            </div>
            <QuantitySelector
              value={item.quantity}
              onChange={(value) => updateItem(item.productId, value)}
            />
            <p className="price">${item.subtotal.toFixed(2)}</p>
            <button className="link" onClick={() => removeItem(item.productId)}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <aside className="summary-card">
        <h3>Order summary</h3>
        <div className="summary-row">
          <span>Total</span>
          <span className="price">${cart.totalPrice.toFixed(2)}</span>
        </div>
        <Link className="btn" to="/checkout">
          Proceed to checkout
        </Link>
      </aside>
    </section>
  );
};

export default Cart;

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { getProducts } from "../api/products";
import { useCart } from "../context/CartContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { notify } = useToast();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await getProducts();
      if (error) {
        notify(error, "error");
        setLoading(false);
        return;
      }
      setProducts(data.data);
      setLoading(false);
    };

    fetchProducts();
  }, [notify]);

  if (loading) {
    return <Loader label="Loading products" />;
  }

  if (!products.length) {
    return (
      <EmptyState
        title="No products yet"
        subtitle="Seed the database to see beautiful items here."
      />
    );
  }

  return (
    <section className="container">
      <div className="hero">
        <div>
          <p className="eyebrow">Curated essentials</p>
          <h1>Design-forward pieces for modern rituals.</h1>
          <p className="subhead">
            Discover a small catalog of thoughtful objects built to elevate your
            daily space.
          </p>
        </div>
        <div className="hero-card">
          <h3>Fast checkout</h3>
          <p>
            Seamless cart flow with instant totals and lightweight validation.
          </p>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onAdd={addItem} />
        ))}
      </div>
    </section>
  );
};

export default Home;

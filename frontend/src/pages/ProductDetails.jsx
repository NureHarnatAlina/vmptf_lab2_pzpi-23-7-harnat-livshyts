import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import { getProductById } from "../api/products";
import { useCart } from "../context/CartContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { notify } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data, error } = await getProductById(id);
      if (error) {
        notify(error, "error");
        setLoading(false);
        return;
      }
      setProduct(data.data);
      setLoading(false);
    };

    fetchProduct();
  }, [id, notify]);

  if (loading) {
    return <Loader label="Loading product" />;
  }

  if (!product) {
    return (
      <div className="container">
        <p>Product not found.</p>
      </div>
    );
  }

  return (
    <section className="container detail-grid">
      <div className="detail-media">
        {product.image ? (
          <img src={product.image} alt={product.title} />
        ) : (
          <div className="image-fallback large">
            <span>Studio</span>
          </div>
        )}
      </div>
      <div className="detail-info">
        <span className="pill">{product.category}</span>
        <h1>{product.title}</h1>
        <p className="detail-description">{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <div className="detail-actions">
          <button className="btn" onClick={() => addItem(product._id)}>
            Add to cart
          </button>
          <button className="btn ghost" onClick={() => navigate("/cart")}>
            View cart
          </button>
        </div>
        <div className="detail-meta">
          <span>In stock: {product.stockQuantity}</span>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;

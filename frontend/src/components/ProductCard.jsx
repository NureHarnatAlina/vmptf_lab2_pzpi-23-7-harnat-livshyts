import { Link } from "react-router-dom";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-image">
        {product.image ? (
          <img src={product.image} alt={product.title} />
        ) : (
          <div className="image-fallback">
            <span>Studio</span>
          </div>
        )}
      </Link>
      <div className="product-body">
        <span className="pill">{product.category}</span>
        <h3>{product.title}</h3>
        <p className="price">${product.price.toFixed(2)}</p>
        <button className="btn" onClick={() => onAdd(product._id)}>
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

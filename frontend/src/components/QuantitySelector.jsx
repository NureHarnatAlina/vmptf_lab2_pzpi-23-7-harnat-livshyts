const QuantitySelector = ({ value, onChange, min = 1 }) => {
  const handleDecrease = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    onChange(value + 1);
  };

  return (
    <div className="qty-control">
      <button type="button" className="qty-btn" onClick={handleDecrease}>
        -
      </button>
      <span className="qty-value">{value}</span>
      <button type="button" className="qty-btn" onClick={handleIncrease}>
        +
      </button>
    </div>
  );
};

export default QuantitySelector;

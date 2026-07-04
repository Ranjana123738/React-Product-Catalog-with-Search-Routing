function Hero({ data }) {
  return (
    <div className="products-container">
      {data.map((product) => (
        <div key={product.id} className="card">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-image"
          />

          <h2>{product.title}</h2>

          <p className="price">${product.price}</p>

          <button
            className={
              product.stock > 10
                ? "in-stock"
                : product.stock > 0
                ? "low-stock"
                : "out-stock"
            }
          >
            {product.stock > 10
              ? "In Stock"
              : product.stock > 0
              ? "Low Stock"
              : "Out of Stock"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default Hero;
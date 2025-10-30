function ProductCard({ product, onClick, isFavorite, toggleFavorite }) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation()
    toggleFavorite(product.id)
  }

  return (
    <div className="product-card" onClick={onClick}>
      <button className={`favorite-btn ${isFavorite ? 'active' : ''}`} onClick={handleFavoriteClick}>
        {isFavorite ? '❤️' : '🤍'}
      </button>
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="product-rating">
            ⭐ {product.rating.rate} ({product.rating.count})
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

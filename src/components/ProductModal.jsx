import { useEffect } from 'react'

function ProductModal({ product, onClose, isFavorite, toggleFavorite }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-body">
          <div className="modal-image-wrapper">
            <img src={product.image} alt={product.title} className="modal-image" />
          </div>
          <div className="modal-details">
            <h2 className="modal-title">{product.title}</h2>
            <p className="modal-category">{product.category}</p>
            <div className="modal-rating">
              ⭐ {product.rating.rate} ({product.rating.count} reviews)
            </div>
            <p className="modal-description">{product.description}</p>
            <div className="modal-footer">
              <span className="modal-price">${product.price.toFixed(2)}</span>
              <button
                className={`modal-favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={() => toggleFavorite(product.id)}
              >
                {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal

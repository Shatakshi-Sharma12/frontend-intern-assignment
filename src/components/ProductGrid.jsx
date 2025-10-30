import ProductCard from './ProductCard'

function ProductGrid({ products, onProductClick, favorites, toggleFavorite }) {
  if (products.length === 0) {
    return <div className="no-products">No products found</div>
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={() => onProductClick(product)}
          isFavorite={favorites.includes(product.id)}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  )
}

export default ProductGrid

import { useState, useEffect } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModal'
import Loader from './components/Loader'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('default')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    fetchProducts()
    loadFavorites()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, searchTerm, category, sortOrder])

  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode'
  }, [darkMode])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://fakestoreapi.com/products')
      if (!response.ok) throw new Error('Failed to fetch products')
      const data = await response.json()
      setProducts(data)
      setFilteredProducts(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const loadFavorites = () => {
    const saved = localStorage.getItem('favorites')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }

  const filterProducts = () => {
    let filtered = [...products]

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (category !== 'all') {
      filtered = filtered.filter(product => product.category === category)
    }

    if (sortOrder === 'low-to-high') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortOrder === 'high-to-low') {
      filtered.sort((a, b) => b.price - a.price)
    }

    setFilteredProducts(filtered)
  }

  const toggleFavorite = (productId) => {
    let newFavorites
    if (favorites.includes(productId)) {
      newFavorites = favorites.filter(id => id !== productId)
    } else {
      newFavorites = [...favorites, productId]
    }
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }

  const categories = ['all', ...new Set(products.map(p => p.category))]

  return (
    <div className="app">
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      <main className="container">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          category={category}
          setCategory={setCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          categories={categories}
        />
        {loading && <Loader />}
        {error && <div className="error-message">Error: {error}</div>}
        {!loading && !error && (
          <ProductGrid
            products={filteredProducts}
            onProductClick={setSelectedProduct}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </main>
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          isFavorite={favorites.includes(selectedProduct.id)}
          toggleFavorite={toggleFavorite}
        />
      )}
    </div>
  )
}

export default App

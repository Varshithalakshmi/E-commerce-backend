
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching products:', error)
        setLoading(false)
      })
  }, [])

  const categories = ['All', ...new Set(products.map(product => product.category))]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || product.category === category

    return matchesSearch && matchesCategory
  })

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  return (
    <div className="app">
      <header className="navbar">
        <h1>FakeStore</h1>
        <div className="cart">
          🛒 Cart: {cart.length}
        </div>
      </header>

      <section className="hero">
        <h2>Welcome to FakeStore</h2>
        <p>Discover products at amazing prices!</p>
      </section>

      <section className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </section>

      <main className="products">
        <h2>Our Products</h2>

        {loading ? (
          <p>Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.title} />

                <h3>{product.title}</h3>

                <p className="price">${product.price}</p>

                <p className="rating">
                  ⭐ {product.rating.rate} ({product.rating.count} reviews)
                </p>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data.products || []);
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchProducts();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/products/search?q=${searchQuery}`);
      setProducts(response.data.results || []);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error('Error searching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchProducts();
  };

  return (
    <div className="App">
      <header>
        <div className="container">
          <h1>🌿 Wonder Shop</h1>
          <p>Organic Market - Your Trusted Affiliate Marketplace</p>
        </div>
      </header>

      <main className="container">
        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">Search</button>
          <button type="button" onClick={handleRefresh} style={{ background: '#764ba2' }}>
            Refresh
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div>
            <h2 style={{ marginBottom: '20px' }}>
              {searchQuery ? `Search results for "${searchQuery}"` : `Featured Products (${products.length})`}
            </h2>
            {products.length === 0 ? (
              <div className="loading">No products found. Try refreshing or searching with different keywords.</div>
            ) : (
              <div className="products-grid">
                {products.map((product, index) => (
                  <div key={index} className="product-card">
                    {product.image && (
                      <div className="product-image">
                        <img
                          src={product.image}
                          alt={product.title}
                          onError={(e) => (e.target.style.display = 'none')}
                        />
                      </div>
                    )}
                    <div className="product-info">
                      <h3 className="product-title">{product.title}</h3>
                      <div className="product-price">{product.price}</div>
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="product-link"
                      >
                        View Product
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <footer>
        <p>&copy; 2026 Wonder Shop - Organic Marketplace. All rights reserved.</p>
        <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>Powered by Froza Affiliate Network</p>
      </footer>
    </div>
  );
}

export default App;

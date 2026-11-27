import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCartContext } from './CartContext';

 function Home() {
  const { addToCart, cartCount } = useCartContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 16;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  const filtered = useMemo(
    () =>
      products.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === '' || item.category === category)
      ),
    [products, search, category]
  );

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const currentProducts = filtered.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filtered.length / productsPerPage);

  return (
    <div>
        <div>
        <nav className='navbar'>
            <h1 className='txt'>Product Search</h1>
          
        <Link to="/cart">
          <button>🛒{cartCount}</button>
        </Link>
      
            
            </nav>
        </div>
        <br></br>
      
      

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option value="men's clothing">men's clothing</option>
        <option value="jewelery">jewelery</option>
        <option value="electronics">electronics</option>
        <option value="women's clothing">women's clothing</option>
      </select>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <div className="product-grid">
        {currentProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img className="product-image" src={product.image} alt={product.title} />
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-category">{product.category}</p>
              <p className="product-price">${product.price}</p>
              <p className="product-rating">
                ★ {product.rating.rate} ({product.rating.count} reviews)
              </p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button className='pv'
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span> {currentPage} of {totalPages}</span>
        <button className='nxt'
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next  
        </button>
      </div>
    </div>
  );
}
export default Home;
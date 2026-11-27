import { Link } from 'react-router-dom';
import { useCartContext } from './CartContext';
import './cart.css';

export default function CartPage() {
  const { cart, cartTotal, increaseQuantity, decreaseQuantity } = useCartContext();

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Your Cart</h1>
        <Link to="/" className="cart-back">
          Back to Products
        </Link>
      </div>
      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          <div className="product-grid">
            {cart.map((product) => (
              <div key={product.id} className="product-card">
                <img
                  className="product-image"
                  src={product.image}
                  alt={product.title}
                />
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-category">{product.category}</p>
                  <p className="product-price">${product.price}</p>
                  <div className="qty-controls">
                    <button onClick={() => decreaseQuantity(product.id)}>-</button>
                    <span>Qty: {product.quantity}</span>
                    <button onClick={() => increaseQuantity(product.id)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <h3 className="cart-total">Total: ${cartTotal.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}
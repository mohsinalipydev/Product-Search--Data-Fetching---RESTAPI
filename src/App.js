import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './home';
import CartPage from './cart';
import { CartProvider } from './CartContext';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
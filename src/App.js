import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './home';
import CartPage from './cart';
import { ContextProvider } from './Context';

function App() {
  return (
    <BrowserRouter>
      <ContextProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </ContextProvider>
    </BrowserRouter>
  );
}

export default App;
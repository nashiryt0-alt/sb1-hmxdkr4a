import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Book from './pages/Book';
import Brands from './pages/Brands';
import Creators from './pages/Creators';
import Work from './pages/Work';
import About from './pages/About';
import Contact from './pages/Contact';
import Bundles from './pages/Bundles';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/creators" element={<Creators />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/bundles" element={<Bundles />} />
      </Routes>
    </CartProvider>
  );
}

export default App;

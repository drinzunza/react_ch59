import './App.css';
import Footer from './components/Footer';
import Header from './components/Navbar';
import About from './pages/About';
import Cart from './pages/Cart';
import Catalog from './pages/Catalog';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Admin from './pages/Admin';

import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/catalog" element={<Catalog />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/admin" element={<Admin />}></Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

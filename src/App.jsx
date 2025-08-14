import './App.css';
import Footer from './components/Footer';
import Header from './components/Navbar';
import About from './pages/About';
import Cart from './pages/Cart';
import Catalog from './pages/Catalog';
import Home from './pages/Home';

import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/catalog" element={<Catalog />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

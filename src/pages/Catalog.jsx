import { useState, useEffect } from 'react';
import DataService from '../services/DataService';
import Product from '../components/Product';
import './Catalog.css';

function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCatalog = async () => {
    try {
      setLoading(true);
      const prods = await DataService.getProducts();
      setProducts(prods);
    } catch (error) {
      console.error('Error loading products', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, []); //means it only runs one

  return (
    <div className="catalog">
      <h2>Product Catalog</h2>
      <p> Showing {products.length} </p>
      <div className="list">
        {products.map((product) => (
          <Product key={product._id} parent={product} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;

/*

MC:
Create an About page
- create the jsx
- create the css

on jsx:
import the css
create the component 

on app.jsx:
import the new component
render it below Catalog

*/

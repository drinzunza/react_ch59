import QuantityPicker from './QuantityPicker';
import './Product.css';

function Product({ parent }) {
  return (
    <div className="col-md-4 mb-4 product">
      <div className="card h-100">
        <img src={parent.image} />
        <div>{parent.title}</div>
        <QuantityPicker />
      </div>
    </div>
  );
}

export default Product;

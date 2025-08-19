import './Admin.css';
import { useState } from 'react';

function Admin() {
  const [couponsList, setCouponsList] = useState([]);
  const [coupon, setCoupon] = useState({
    code: '',
    discount: '',
  });
  const [product, setProduct] = useState({
    title: '',
    image: '',
    price: '',
  });

  function save() {
    console.log(coupon);
    let copy = [...couponsList];
    copy.push(coupon);
    setCouponsList(copy);
  }

  function handleEvent(e) {
    const value = e.target.value;
    const name = e.target.name;

    /**
     * 3 Steps to modify Obj or Arrays in State variables
     * - Create a copy
     * - Modify the copy
     * - Set the copy to the original variable
     */
    let copy = { ...coupon };
    if (name == 'discount') {
      copy[name] = Number(value);
    } else {
      copy[name] = value;
    }
    setCoupon(copy);
  }

  function saveProduct() {
    console.log(product);
  }

  function handleProductEvent(e) {
    const value = e.target.value;
    const name = e.target.name;

    let copy = { ...product };
    copy[name] = value;
    setProduct(copy);
  }

  return (
    <>
      <div className="container admin">
        <div className="parent">
          <section>
            {/* Product Section */}
            <div className="products">
              <h3>Products </h3>
              <div className="form-field">
                <label className="form-label">Title: </label>
                <input className="form-control" type="text" name="title" onBlur={handleProductEvent} />
              </div>
              <div className="form-field">
                <label className="form-label">Image: </label>
                <input className="form-control" type="text" name="image" onBlur={handleProductEvent} />
              </div>
              <div className="form-field">
                <label className="form-label">Price: </label>
                <input className="form-control" type="number" name="price" onBlur={handleProductEvent} />
              </div>

              <button className="btn btn-sm btn-primary" onClick={saveProduct}>
                Save
              </button>
            </div>
          </section>
          <section>
            {/* Discounts Section */}
            <div className="discounts">
              <h3> Discount codes </h3>
              <div className="form-field">
                <label className="form-label">Code: </label>
                <input className="form-control" type="text" name="code" onBlur={handleEvent} />
              </div>
              <div className="form-field">
                <label className="form-label">Discount: </label>
                <input className="form-control" type="number" name="discount" onBlur={handleEvent} />
              </div>

              <button className="btn btn-sm btn-primary" onClick={save}>
                Save
              </button>
            </div>

            <div>
              <h4>Your saved discounts</h4>
              <ul>
                {couponsList.map((cp) => (
                  <li>
                    {cp.code} - ${cp.discount}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default Admin;

/**
 * Displayed the list of products
 *
 * - create a list to contain the created products
 * - on the save of the product, push the object into the list (using 3 steps)
 * - display the products below the form
 *
 * - display:
 * Title - $price
 */

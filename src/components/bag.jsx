import React, { useState } from "react";
import bagImage from "../image/bagg.webp";

function Bag({ pname, price, productquantity_instock, productquantity_purchased }) {
  const [quantity, setQuantity] = useState(productquantity_purchased);

  return (
    <div className="container mt-4">
      <div className="card shadow p-3 " style={{ maxWidth: "400px" }}>
        
        <img
          src={bagImage}
          alt="Product"
          className="card-img-top img-fluid rounded"
        />

        <div className="card-body text-center">
          <h5 className="card-title fw-bold">
            PRODUCT NAME: {pname}
          </h5>

          <p className="card-text">
            <strong>Purchased:</strong> {quantity}
          </p>

          <div className="d-flex justify-content-center gap-3 mb-3">
            <button
              className="btn btn-success"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>

            <button
              className="btn btn-danger"
              onClick={() => quantity > 0 && setQuantity(quantity - 1)}
            >
              -
            </button>
          </div>

          <p className="card-text">
            <strong>In Stock:</strong> {productquantity_instock - quantity}
          </p>

          <h6 className="text-primary fw-bold">
            TOTAL PRICE: ₹{price * quantity}
          </h6>
        </div>
      </div>
    </div>
  );
}

export default Bag;

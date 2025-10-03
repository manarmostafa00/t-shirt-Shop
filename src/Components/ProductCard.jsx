// src/Components/ProductCard.jsx
import React from "react";

function ProductCard({ product, onAddToCart, onAddToWishlist }) {
  return (
    <div className="card h-100">
      <img src={product.image} className="card-img-top" alt={product.name} style={{ objectFit: "cover", height: 300 }} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">{product.description}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <strong>{product.price} EGP</strong>
          <div>
            <button className="btn btn-sm btn-outline-danger me-2" onClick={() => onAddToWishlist(product)}>♥</button>
            <button className="btn btn-sm btn-secondary" onClick={() => onAddToCart(product)}>Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

// src/Pages/Wishlist.jsx
import React, { useState, useEffect } from "react";
import { getWishlist, removeFromWishlist, addToCart } from "../Services/localStorageService.js";

function Wishlist() {
  const [wish, setWish] = useState([]);

  useEffect(() => {
    setWish(getWishlist());
  }, []);

  const handleRemove = (id) => {
    removeFromWishlist(id);
    setWish(getWishlist());
  };

  const handleAddToCart = (p) => {
    addToCart(p);
    alert("  Added to cart Successfully ");
  };

  return (
    <div>
      <h3>Wishlist</h3>
      {wish.length === 0 ? <p>Wish list is Empty  </p> : (
        wish.map(item => (
          <div className="card mb-2" key={item.id}>
            <div className="card-body d-flex align-items-center">
              <img src={item.image} alt={item.name} style={{ width: 100, height: 70, objectFit: "cover" }} className="me-3" />
              <div className="flex-grow-1">
                <h6>{item.name}</h6>
                <p className="mb-1">{item.price} EGP</p>
                <div>
                  <button className="btn btn-sm btn-secondary me-2" onClick={() => handleAddToCart(item)}>Add to cart</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleRemove(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;

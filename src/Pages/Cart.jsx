
import React, { useState, useEffect } from "react";
import { getCart, removeFromCart, setCart } from "../Services/localStorageService.js";
function Cart() {
  const [cart, setCartState] = useState([]);

  useEffect(() => {
    setCartState(getCart());
  }, []);

  const handleRemove = (id) => {
    removeFromCart(id);
    const newCart = getCart();
    setCartState(newCart);
  };

  const changeQty = (id, delta) => {
    const c = getCart().map(item => {
      if (item.id === id) item.qty = Math.max(1, (item.qty || 1) + delta);
      return item;
    });
    setCart(c);
    setCartState(c);
  };

  const total = cart.reduce((s, p) => s + p.price * (p.qty || 1), 0);

  return (
    <div>
      <h3>Cart</h3>
      {cart.length === 0 ? <p>Empty cart</p> : (
        <div>
          {cart.map(item => (
            <div className="card mb-2" key={item.id}>
              <div className="card-body d-flex align-items-center">
                <img src={item.image} alt={item.name} style={{ width: 100, height: 70, objectFit: "cover" }} className="me-3" />
                <div className="flex-grow-1">
                  <h6>{item.name}</h6>
                  <p className="mb-1">{item.price} EGP</p>
                  <div>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => changeQty(item.id, -1)}>-</button>
                    <span className="me-2">{item.qty || 1}</span>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => changeQty(item.id, +1)}>+</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleRemove(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <h5 className="mt-3">Total: {total} EGP</h5>
        </div>
      )}
    </div>
  );
}

export default Cart;

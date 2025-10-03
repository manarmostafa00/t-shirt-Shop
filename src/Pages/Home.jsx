import React from "react";
import products from "../Services/productsData.js";
import ProductCard from "../Components/ProductCard.jsx";


function Home({onAddToCart, onAddToWishlist }) {
  return (
    <div>
      <div className="text-center mb-4">
        <h2>T-Shirts Store</h2>
        <p className="lead">
          Find the most Comfortable T-Shirt in the World
          <br />
          Shop Now!
        </p>
      </div>

      <div className="row g-3">
        {products.map((p) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={p.id}>
            <ProductCard
              product={p}
              onAddToCart={onAddToCart}
              onAddToWishlist={onAddToWishlist}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;

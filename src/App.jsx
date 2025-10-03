import React, { useState, useEffect } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx";
import Signup from "./Pages/Signup.jsx";
import Cart from "./Pages/Cart.jsx";
import Wishlist from "./Pages/Wishlist.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import NotFound from "./Pages/NotFound.jsx";

import { 
  getCurrentUser, 
  addToCart as lsAddToCart,
  addToWishlist as lsAddToWishlist ,
} from "./Services/localStorageService.js";

import MasterLayout from "./Components/MasterLayout.jsx";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
  const savedUser = getCurrentUser();
  if (savedUser) {
    setCurrentUser(savedUser);
  }
    
  }, []);

  
  const handleAddToCart = (product) => {
    if (!currentUser) {
      alert("You must login first to add products to cart!");
      window.location.href = "/login";
      return;
    }
    lsAddToCart(product);
    alert("Product added to cart");
  };

  const handleAddToWishlist = (product) => {
    if (!currentUser) {
      alert("You must login first to add products to wishlist!");
      window.location.href = "/login";
      return;
    }
    lsAddToWishlist(product);
    alert("Product added to wishlist");
  };


  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MasterLayout currentUser={currentUser}  setCurrentUser={setCurrentUser}/>,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Home onAddToCart={handleAddToCart} onAddToWishlist={handleAddToWishlist} /> },
        { path: "home", element: <Home  onAddToCart={handleAddToCart} onAddToWishlist={handleAddToWishlist} /> },
        { path: "about", element: <About /> },
        { path: "cart", element: <Cart /> },
        { path: "wishlist", element: <Wishlist /> },
        { path: "login", element: <Login setCurrentUser={setCurrentUser} /> },
        { path: "signup", element: <Signup setCurrentUser={setCurrentUser} /> },
        { path: "contact", element: <Contact /> },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;

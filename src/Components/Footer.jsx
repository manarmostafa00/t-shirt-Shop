import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4 ">
      <div className="container text-center">
        <p className="mb-1">© {new Date().getFullYear()} T-Shirts Store</p>
        <small>العنوان: القاهرة • ت: 0100555666 • Email: t-shirt@gmail.com</small>
      </div>
    </footer>
  );
}

export default Footer;

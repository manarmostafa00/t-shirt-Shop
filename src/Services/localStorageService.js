const LS = window.localStorage;

export function getItem(key) {
  try {
    const v = LS.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch (err) {
    console.error("Error parsing localStorage item:", key, err);
    return null;
  }
}

export function setItem(key, value) {
  try {
    LS.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("Error setting localStorage item:", key, err);
  }
}

export function getUsers() {
  return getItem("users") || [];
}

export function addUser(user) {
  const users = getUsers();
  users.push(user);
  setItem("users", users);
}
export function getCurrentUser() {
  return getItem("currentUser");
}
export function setCurrentUser(user) {
  setItem("currentUser", user);
}
export function logout() {
  LS.removeItem("currentUser");
}

export function getCart() {
  return getItem("cart") || [];
}
export function setCart(items) {
  setItem("cart", items);
}
export function addToCart(product) {
  const cart = getCart();
  const found = cart.find((p) => p.id === product.id);
  if (found) {
    found.qty = (found.qty || 1) + 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  setCart(cart);
}
export function removeFromCart(productId) {
  const cart = getCart().filter((p) => p.id !== productId);
  setCart(cart);
}

export function getWishlist() {
  return getItem("wishlist") || [];
}
export function setWishlist(items) {
  setItem("wishlist", items);
}
export function addToWishlist(product) {
  const w = getWishlist();
  if (!w.find(p => p.id === product.id)) {
    w.push(product);
    setWishlist(w);
  }
}
export function removeFromWishlist(productId) {
  const w = getWishlist().filter(p => p.id !== productId);
  setWishlist(w);
}

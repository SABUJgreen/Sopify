export function getCart() {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem("cart_items");
  return raw ? JSON.parse(raw) : [];
}

export function setCart(items) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("cart_items", JSON.stringify(items));
}

export function addToCart(product, qty = 1) {
  const items = getCart();
  const existing = items.find((i) => i.handle === product.handle);
  if (existing) {
    existing.qty += qty;
  } else {
    items.push({
      handle: product.handle,
      title: product.title,
      price: product.price,
      image: product.images?.[0],
      qty
    });
  }
  setCart(items);
  return items;
}

export function updateQty(handle, qty) {
  const items = getCart();
  const next = items.map((i) => (i.handle === handle ? { ...i, qty } : i));
  setCart(next);
  return next;
}

export function removeItem(handle) {
  const items = getCart().filter((i) => i.handle !== handle);
  setCart(items);
  return items;
}

export function clearCart() {
  setCart([]);
}

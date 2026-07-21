import React, { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 1299,
    image: "https://picsum.photos/300?random=1",
  },
  {
    id: 2,
    name: "MacBook Air M3",
    price: 1499,
    image: "https://picsum.photos/300?random=2",
  },
  {
    id: 3,
    name: "Nike Running Shoes",
    price: 120,
    image: "https://picsum.photos/300?random=3",
  },
  {
    id: 4,
    name: "Sony Headphones",
    price: 199,
    image: "https://picsum.photos/300?random=4",
  },
  {
    id: 5,
    name: "Smart Watch",
    price: 299,
    image: "https://picsum.photos/300?random=5",
  },
  {
    id: 6,
    name: "Gaming Keyboard",
    price: 99,
    image: "https://picsum.photos/300?random=6",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increase = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filtered = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>🛒 ShopEase</h1>

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="cartCount">
          Cart ({cart.reduce((a, b) => a + b.quantity, 0)})
        </div>
      </header>

      <div className="container">
        <div className="products">
          {filtered.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt="" />

              <h3>{item.name}</h3>

              <h2>${item.price}</h2>

              <button onClick={() => addToCart(item)}>
                Add To Cart
              </button>
            </div>
          ))}
        </div>

        <div className="cart">
          <h2>Shopping Cart</h2>

          {cart.length === 0 && <p>Cart is Empty</p>}

          {cart.map((item) => (
            <div className="cartItem" key={item.id}>
              <img src={item.image} alt="" />

              <div>
                <h4>{item.name}</h4>
                <p>${item.price}</p>

                <div className="qty">
                  <button onClick={() => decrease(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increase(item.id)}>
                    +
                  </button>
                </div>
              </div>

              <button
                className="remove"
                onClick={() => removeItem(item.id)}
              >
                X
              </button>
            </div>
          ))}

          <h2>Total : ${total.toFixed(2)}</h2>

          <button className="checkout">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
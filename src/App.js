import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";
import Header from "./components/layouts/Header";
import Meals from "./components/meals/Meals";
import CartProvider from "./store/CartProvider";
import Cart from "./components/Cart/Cart";

function App() {
  const [cartIsVisible, setCartIsVisible] = useState(false);

  const showCartHandler = () => {
    setCartIsVisible(true);
  };

  const hideCartHandler = () => {
    setCartIsVisible(false);
  };

  return (
    <CartProvider>
      {cartIsVisible && <Cart onClose={hideCartHandler} />}
      <Header onShowCart={showCartHandler} />
      <main className="p-4">
        <Meals />
      </main>
    </CartProvider>
  );
}

export default App;

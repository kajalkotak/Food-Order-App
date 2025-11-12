//Header.js

import Button from "../UI/Button";
import { useContext } from "react";
import CartContext from "../../store/cart-context";

function Header(props) {
  const cartCtx = useContext(CartContext);

  return (
    <header className="bg-green-500 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">ReactMeals</h1>
      <Button onClick={props.onShowCart} className="hover:bg-gray-200">
        🛒 Cart ({cartCtx.items.length})
      </Button>
      <Button className="bg-red-500 text-white">View Meals</Button>
    </header>
  );
}

export default Header;

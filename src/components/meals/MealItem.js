//MealItem.js

import { useContext } from "react";
import { formatCurrency } from "../../util/formatCurrency";
import CartContext from "../../store/cart-context";
import Button from "../UI/Button";

function MealItem(props) {
  const cartCtx = useContext(CartContext);

  const addToCartHandler = () => {
    cartCtx.addItem({
      id: props.id,
      name: props.name,
      price: props.price,
      amount: 1, // 1 quantity per click
    });
  };

  return (
    <li className="mb-4 border rounded-lg p-4 shadow hover:shadow-md transition">
      <h3 className="font-bold text-lg text-blue-500">{props.name}</h3>
      <p className="text-gray-700">{props.description}</p>
      <p className="text-yellow-400">{props.category}</p>
      <p className="text-green-600 font-semibold">
        {formatCurrency(props.price)}
      </p>
      <Button onClick={addToCartHandler} className="mt-2">
        + Add to Cart
      </Button>
    </li>
  );
}

export default MealItem;

// Cart.js

import React, { useContext } from "react";
import Modal from "../UI/Modal";
import CartContext from "../../store/cart-context";
import { formatCurrency } from "../../util/formatCurrency";
// import "./App.css";

const Cart = (props) => {
  const cartCtx = useContext(CartContext);

  const totalAmount = formatCurrency(cartCtx.totalAmount);
  const hasItems = cartCtx.items.length > 0;

  const cartItems = (
    <ul className="cart-items">
      {cartCtx.items.map((item) => (
        <li key={item.id} className="mb-2 border-b pb-2">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">{item.name}</h2>
            <div className="summary flex items-center gap-2">
              <span className="price">{formatCurrency(item.price)}</span>
              <span className="amount">x {item.amount}</span>
            </div>
          </div>
          <div className="actions mt-2 flex gap-2">
            <button
              onClick={() => cartCtx.removeItem(item.id)}
              className="bg-red-500 text-white px-2 rounded"
            >
              -
            </button>
            <button
              onClick={() => cartCtx.addItem({ ...item, amount: 1 })}
              className="bg-green-500 text-white px-2 rounded"
            >
              +
            </button>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <Modal onClose={props.onClose}>
      {cartItems}
      <div className="total flex justify-between mt-4 font-semibold text-lg">
        <span>Total Amount</span>
        <span>{totalAmount}</span>
      </div>
      <div className="actions flex justify-end gap-2 mt-4">
        <button
          className="button--alt bg-gray-300 px-4 py-2 rounded"
          onClick={props.onClose}
        >
          Close
        </button>
        {hasItems && (
          <>
            <button
              className="button bg-red-500 text-white px-4 py-2 rounded"
              onClick={cartCtx.clearCart}
            >
              Clear Cart
            </button>
            <button className="button bg-green-500 text-white px-4 py-2 rounded">
              Order
            </button>
          </>
        )}
      </div>
    </Modal>
  );
};

export default Cart;

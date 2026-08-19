import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping, onCheckout }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const calculateItemSubtotal = (item) => item.cost * item.quantity;

  const calculateTotalAmount = () =>
    cartItems.reduce((total, item) => total + calculateItemSubtotal(item), 0);

  const totalItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart cart--empty">
        <span className="cart__empty-icon" aria-hidden="true">🪴</span>
        <h1 className="cart__empty-heading">Your cart is bare soil.</h1>
        <p className="cart__empty-text">Head back to the collection and pick something green.</p>
        <button className="btn btn--primary" onClick={onContinueShopping}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart__intro">
        <span className="eyebrow">Your Cart</span>
        <h1 className="cart__heading">
          {totalItemCount} {totalItemCount === 1 ? 'plant' : 'plants'} ready to ship
        </h1>
      </div>

      <div className="cart__items">
        {cartItems.map((item) => (
          <div className="cart-card" key={item.name}>
            <div className="cart-card__thumb" aria-hidden="true">{item.image}</div>
            <div className="cart-card__details">
              <h2 className="cart-card__name">{item.name}</h2>
              <p className="cart-card__unit-cost">${item.cost.toFixed(2)} each</p>
            </div>

            <div className="cart-card__quantity">
              <button
                className="qty-btn"
                onClick={() => handleDecrement(item)}
                aria-label={`Decrease quantity of ${item.name}`}
              >
                −
              </button>
              <span className="qty-value">{item.quantity}</span>
              <button
                className="qty-btn"
                onClick={() => handleIncrement(item)}
                aria-label={`Increase quantity of ${item.name}`}
              >
                +
              </button>
            </div>

            <div className="cart-card__subtotal">
              ${calculateItemSubtotal(item).toFixed(2)}
            </div>

            <button
              className="btn btn--delete"
              onClick={() => handleRemove(item)}
              aria-label={`Remove ${item.name} from cart`}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="cart__summary">
        <div className="cart__total">
          <span>Total</span>
          <span className="cart__total-amount">${calculateTotalAmount().toFixed(2)}</span>
        </div>
        <div className="cart__actions">
          <button className="btn btn--secondary" onClick={onContinueShopping}>
            Continue Shopping
          </button>
          <button className="btn btn--primary" onClick={onCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;

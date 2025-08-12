import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, creation_products,getTotalCartAmount } = useContext(StoreContext);

  const navigate = useNavigate();

  // Check if cart has at least one item
  const cartHasItems = creation_products.some(item => cartItems[item.id] > 0);

  // Calculate totals
  const subtotal = creation_products.reduce((total, item) => {
    return total + item.price * cartItems[item.id];
  }, 0);
  const deliveryFee = 2;
  const total = subtotal + deliveryFee;

  if (!cartHasItems) {
    return (
      <div className="cart">
        <h2>Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Image</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        {creation_products.map((item) => {
          const quantity = cartItems[item.id];

          if (quantity > 0) {
            return (
              <div key={item.id} className="cart-items-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />

                <p className="cart-item-name">{item.name}</p>             {/* Title */}
                <p className="cart-item-price">₹{item.price}</p>          {/* Price */}
                <p className="cart-item-qty">Qty: {quantity}</p>          {/* Quantity */}
                <p className="cart-item-total">₹{item.price * quantity}</p> {/* Total */}
                <p className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>❌</p>
              </div>

            );
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>₹{getTotalCartAmount()}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>₹{40}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Total</p>
            <b>₹{getTotalCartAmount()+40}</b>
          </div>
          <button onClick={()=>navigate('/order')}>PROCEED TO BUY</button>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, enter it here:</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder="Promo code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
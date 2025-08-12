import React, { useContext } from 'react';
import './CreationItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';


const CreationItem = ({ id, name, price, description, image }) => {
  
  const {cartItems,addToCart,removeFromCart} = useContext(StoreContext);

  return (
    <div className='creation-item'>
      <div className="creation-item-image-container">
        <img className='creation-item-image' src={image} alt={name} />
        {!cartItems[id]  
        ? ( <img
            className='add'
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="Add Item"
          />
        ) : (
          <div className='creation-item-counter'>
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt="Remove Item"
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt="Add Item"
            />
          </div>
        )}
      </div>

      <div className="creation-item-info">
        <div className="creation-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating Stars" />
        </div>
        <p className="creation-item-desc">{description}</p>
        <p className="creation-item-price">₹{price}</p>
      </div>
    </div>
  );
};

export default CreationItem;

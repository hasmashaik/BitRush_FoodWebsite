import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';

const FoodItemCard = ({ foodItem, onAddToCart, onOrderNow }) => {
  return (
    <div className="food-item-card">
      <img src={foodItem.image} alt={foodItem.name} className="food-item-image" />
      
      <div className="food-item-content">
        <div className="food-item-header">
          <h3 className="food-item-name">{foodItem.name}</h3>
          <div className="food-item-discount">{foodItem.discount}</div>
        </div>
        
        <p className="food-item-description">{foodItem.description}</p>
        
        <div className="food-item-price-section">
          <div className="food-item-prices">
            <span className="food-item-current-price">₹{foodItem.price}</span>
            <span className="food-item-original-price">₹{foodItem.originalPrice}</span>
          </div>
          <div className="food-item-delivery-time">
            {foodItem.deliveryTime}
          </div>
        </div>
        
        <div className="food-item-actions">
          <button 
            className="add-to-cart-btn"
            onClick={onAddToCart}
            id={`add-btn-${foodItem.id}`}
          >
            <FiShoppingCart /> Add to Cart
          </button>
          <button 
            className="order-now-food-btn"
            onClick={onOrderNow}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodItemCard;
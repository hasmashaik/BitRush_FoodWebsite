import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiPlus, FiMinus, FiShoppingCart, FiClock, FiStar } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { restaurants } from '../utils/data';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [quantity, setQuantity] = useState(1);
  const [showOrderPopup, setShowOrderPopup] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    phone: '',
    address: '',
    instructions: ''
  });

  const restaurant = restaurants.find(r => r.id === parseInt(id));

  if (!restaurant) {
    return (
      <div>
        <Header />
        <div className="not-found">
          <h2>Restaurant not found</h2>
          <button onClick={() => navigate('/restaurants')}>Back to Restaurants</button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (food) => {
    dispatch(addToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      quantity: 1,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name
    }));
  };

  const handleOrderNow = () => {
    setShowOrderPopup(true);
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    // Add order logic here
    setShowOrderPopup(false);
    navigate('/order-placed');
  };

  return (
    <div className="product-detail-page page-transition">
      <Header />
      
      <div className="back-home" onClick={() => navigate('/restaurants')}>
        <FiArrowLeft /> Back to Restaurants
      </div>

      <div className="restaurant-header">
        <div className="restaurant-banner">
          <img src={restaurant.image} alt={restaurant.name} className="banner-image" />
          <div className="banner-overlay">
            <h1>{restaurant.name}</h1>
            <div className="restaurant-info">
              <span className="rating"><FiStar /> {restaurant.rating}</span>
              <span className="delivery-time"><FiClock /> {restaurant.deliveryTime}</span>
              <span className="price">{restaurant.price}</span>
            </div>
            <p className="cuisine">{restaurant.cuisine}</p>
            <p className="location">{restaurant.location}</p>
          </div>
        </div>
      </div>

      <div className="foods-container">
        <h2>Menu</h2>
        <div className="foods-grid">
          {restaurant.foods.map(food => (
            <div key={food.id} className="food-card hover-lift">
              <img src={food.image} alt={food.name} className="food-card-image" />
              <div className="food-card-info">
                <h4>{food.name}</h4>
                <p className="food-price">₹{food.price}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(food)}
                >
                  <FiShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="order-now-section">
        <button className="order-now-btn btn-pulse" onClick={handleOrderNow}>
          Order Now
        </button>
      </div>

      {/* Order Popup Modal */}
      {showOrderPopup && (
        <div className="popup-overlay fade-in">
          <div className="popup-content slide-up">
            <h2>Order Details</h2>
            <form onSubmit={handleOrderSubmit} className="order-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  required
                  value={orderDetails.name}
                  onChange={(e) => setOrderDetails({...orderDetails, name: e.target.value})}
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  required
                  value={orderDetails.phone}
                  onChange={(e) => setOrderDetails({...orderDetails, phone: e.target.value})}
                  placeholder="Enter your phone number"
                />
              </div>
              
              <div className="form-group">
                <label>Delivery Address</label>
                <textarea
                  required
                  value={orderDetails.address}
                  onChange={(e) => setOrderDetails({...orderDetails, address: e.target.value})}
                  placeholder="Enter your delivery address"
                  rows="3"
                />
              </div>
              
              <div className="form-group">
                <label>Special Instructions (Optional)</label>
                <textarea
                  value={orderDetails.instructions}
                  onChange={(e) => setOrderDetails({...orderDetails, instructions: e.target.value})}
                  placeholder="Any special instructions for delivery"
                  rows="2"
                />
              </div>
              
              <div className="popup-actions">
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowOrderPopup(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="confirm-order-btn">
                  Confirm Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;
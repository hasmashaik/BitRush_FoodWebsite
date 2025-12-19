import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FoodItemCard from '../components/FoodItemCard';
import { restaurants } from '../utils/data';
import { FiArrowLeft, FiStar, FiClock, FiMapPin, FiShoppingCart, FiCheck, FiTag } from 'react-icons/fi';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    phone: '',
    address: '',
    instructions: ''
  });

  // Find the restaurant by ID
  const restaurant = restaurants.find(r => r.id === parseInt(id));

  // If restaurant not found, show error and redirect
  if (!restaurant) {
    return (
      <div className="restaurant-detail-page">
        <Header />
        <div className="restaurant-not-found">
          <div className="back-home" onClick={() => navigate('/restaurants')}>
            <FiArrowLeft /> Back to Restaurants
          </div>
          <div className="error-container">
            <h2>Restaurant Not Found</h2>
            <p>The restaurant you're looking for doesn't exist.</p>
            <button 
              className="browse-btn" 
              onClick={() => navigate('/restaurants')}
            >
              Browse Restaurants
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = (foodItem) => {
    dispatch(addToCart({
      id: foodItem.id,
      name: foodItem.name,
      price: foodItem.price,
      image: foodItem.image,
      quantity: 1,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name
    }));
    
    // Show success animation
    const btn = document.getElementById(`add-btn-${foodItem.id}`);
    if (btn) {
      btn.innerHTML = '<FiCheck /> Added';
      btn.style.background = 'var(--swiggy-green)';
      setTimeout(() => {
        btn.innerHTML = '<FiShoppingCart /> Add to Cart';
        btn.style.background = '';
      }, 1500);
    }
  };

  const handleOrderNow = (foodItem) => {
    dispatch(addToCart({
      id: foodItem.id,
      name: foodItem.name,
      price: foodItem.price,
      image: foodItem.image,
      quantity: 1,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name
    }));
    setShowOrderModal(true);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setShowOrderModal(false);
    navigate('/order-placed');
  };

  return (
    <div className="restaurant-detail-page">
      <Header />
      
      <div className="back-home" onClick={() => navigate('/restaurants')}>
        <FiArrowLeft /> Back to Restaurants
      </div>

      {/* Restaurant Header */}
      <div className="restaurant-detail-header">
        <div className="restaurant-detail-banner">
          <img 
            src={restaurant.bannerImage || restaurant.image} 
            alt={restaurant.name} 
            className="restaurant-detail-image" 
          />
          <div className="restaurant-detail-overlay">
            <h1>{restaurant.name}</h1>
            <div className="restaurant-detail-info">
              <span className="restaurant-detail-rating">
                <FiStar /> {restaurant.rating}
              </span>
              <span className="restaurant-detail-time">
                <FiClock /> {restaurant.deliveryTime}
              </span>
              <span className="restaurant-detail-price">{restaurant.price}</span>
            </div>
            <p className="restaurant-detail-cuisine">{restaurant.cuisine}</p>
            <p className="restaurant-detail-location">
              <FiMapPin /> {restaurant.location}
            </p>
            {restaurant.offer && (
              <div className="restaurant-detail-offer">
                <FiTag /> {restaurant.offer}
              </div>
            )}
            <p className="restaurant-detail-description">{restaurant.description}</p>
          </div>
        </div>
      </div>

      {/* Food Items Grid */}
      <div className="restaurant-food-items">
        <h2>Menu Items ({restaurant.foodItems.length})</h2>
        <div className="food-items-grid">
          {restaurant.foodItems.map(foodItem => (
            <FoodItemCard 
              key={foodItem.id}
              foodItem={foodItem}
              onAddToCart={() => handleAddToCart(foodItem)}
              onOrderNow={() => handleOrderNow(foodItem)}
            />
          ))}
        </div>
      </div>

      {/* Order Modal */}
      {showOrderModal && (
        <div className="order-modal-overlay">
          <div className="order-modal-content">
            <h2>Order Details</h2>
            <form onSubmit={handlePlaceOrder}>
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
              
              <div className="modal-buttons">
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowOrderModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="place-order-btn">
                  Place Order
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

export default RestaurantDetail;
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FoodItemCard from '../components/FoodItemCard';
import { restaurants } from '../utils/data';
import {
  FiArrowLeft,
  FiStar,
  FiClock,
  FiMapPin,
  FiShoppingCart,
  FiCheck,
  FiTag
} from 'react-icons/fi';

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

  const [errors, setErrors] = useState({
    name: '',
    phone: ''
  });

  const restaurant = restaurants.find(r => r.id === parseInt(id));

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

  /* ---------------- NAME VALIDATION ---------------- */
  const handleNameChange = (e) => {
    const value = e.target.value;
    const nameRegex = /^[A-Za-z\s]*$/;

    if (!nameRegex.test(value) || value.length > 20) {
      setErrors(prev => ({
        ...prev,
        name: 'Not valid. No special characters and length < 20'
      }));
      return;
    }

    setErrors(prev => ({ ...prev, name: '' }));
    setOrderDetails({ ...orderDetails, name: value });
  };

  /* ---------------- PHONE VALIDATION ---------------- */
  const handlePhoneChange = (e) => {
    const value = e.target.value;

    if (!/^\d*$/.test(value)) {
      setErrors(prev => ({ ...prev, phone: 'Only digits allowed' }));
      return;
    }

    if (value.length > 10) return;

    if (value.length === 1 && value === '0') {
      setErrors(prev => ({
        ...prev,
        phone: 'Phone number cannot start with 0'
      }));
      return;
    }

    setErrors(prev => ({ ...prev, phone: '' }));
    setOrderDetails({ ...orderDetails, phone: value });
  };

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

    const btn = document.getElementById(`add-btn-${foodItem.id}`);
    if (btn) {
      btn.innerHTML = 'Added';
      btn.style.background = 'var(--swiggy-green)';
      setTimeout(() => {
        btn.innerHTML = 'Add to Cart';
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

    if (errors.name || errors.phone) return;

    if (orderDetails.phone.length !== 10) {
      setErrors(prev => ({
        ...prev,
        phone: 'Phone number must be 10 digits'
      }));
      return;
    }

    setShowOrderModal(false);
    navigate('/order-placed');
  };

  return (
    <div className="restaurant-detail-page">
      <Header />

      <div className="back-home" onClick={() => navigate('/restaurants')}>
        <FiArrowLeft /> Back to Restaurants
      </div>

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
              <span><FiStar /> {restaurant.rating}</span>
              <span><FiClock /> {restaurant.deliveryTime}</span>
              <span>{restaurant.price}</span>
            </div>
            <p>{restaurant.cuisine}</p>
            <p><FiMapPin /> {restaurant.location}</p>
            {restaurant.offer && (
              <div><FiTag /> {restaurant.offer}</div>
            )}
            <p>{restaurant.description}</p>
          </div>
        </div>
      </div>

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
                  onChange={handleNameChange}
                  placeholder="Enter your name"
                />
                {errors.name && <p className="error-text">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  required
                  value={orderDetails.phone}
                  onChange={handlePhoneChange}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </div>

              <div className="form-group">
                <label>Delivery Address</label>
                <textarea
                  required
                  value={orderDetails.address}
                  onChange={(e) =>
                    setOrderDetails({ ...orderDetails, address: e.target.value })
                  }
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Special Instructions</label>
                <textarea
                  value={orderDetails.instructions}
                  onChange={(e) =>
                    setOrderDetails({ ...orderDetails, instructions: e.target.value })
                  }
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

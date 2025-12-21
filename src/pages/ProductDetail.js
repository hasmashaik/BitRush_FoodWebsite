import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiShoppingCart, FiClock, FiStar } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import OrderPopup from '../components/OrderPopup';
import { restaurants } from '../utils/data';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [showOrderPopup, setShowOrderPopup] = useState(false);

  const restaurant = restaurants.find(r => r.id === parseInt(id));

  const styles = {
    page: {
      minHeight: '100vh',
      background: '#f8f9fa'
    },
    backHome: {
      padding: '16px 24px',
      background: 'white',
      margin: '20px',
      borderRadius: '12px',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      color: '#666',
      fontWeight: '600',
      transition: 'all 0.2s ease',
      border: 'none',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    },
    restaurantHeader: {
      margin: '0 20px'
    },
    restaurantBanner: {
      position: 'relative',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      height: '300px'
    },
    bannerImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    bannerOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
      color: 'white',
      padding: '30px'
    },
    restaurantInfo: {
      display: 'flex',
      gap: '20px',
      marginBottom: '10px'
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      background: 'rgba(255,255,255,0.2)',
      padding: '4px 10px',
      borderRadius: '20px'
    },
    foodsContainer: {
      padding: '40px 20px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    foodsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '25px',
      marginTop: '30px'
    },
    foodCard: {
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    foodCardImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    },
    foodCardInfo: {
      padding: '20px'
    },
    foodPrice: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#ff6b35',
      margin: '10px 0'
    },
    addToCartBtn: {
      width: '100%',
      padding: '12px',
      background: 'linear-gradient(135deg, #ff6b35, #ff4757)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      transition: 'all 0.2s ease'
    },
    orderNowSection: {
      position: 'sticky',
      bottom: '0',
      background: 'white',
      padding: '20px',
      textAlign: 'center',
      boxShadow: '0 -5px 20px rgba(0,0,0,0.1)'
    },
    orderNowBtn: {
      padding: '16px 40px',
      fontSize: '1.2rem',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #ff6b35, #ff4757)',
      color: 'white',
      border: 'none',
      borderRadius: '50px',
      cursor: 'pointer',
      boxShadow: '0 5px 20px rgba(255,107,53,0.3)',
      transition: 'all 0.3s ease',
      animation: 'pulse 2s infinite'
    },
    notFound: {
      textAlign: 'center',
      padding: '100px 20px'
    }
  };

  if (!restaurant) {
    return (
      <div style={styles.page}>
        <Header />
        <div style={styles.notFound}>
          <h2>Restaurant not found</h2>
          <button 
            onClick={() => navigate('/restaurants')}
            style={{ 
              padding: '12px 24px',
              background: '#ff6b35',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              marginTop: '20px'
            }}
          >
            Back to Restaurants
          </button>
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

  const handleOrderSubmit = (orderData) => {
    console.log('Order submitted from ProductDetail:', { 
      restaurant, 
      orderData,
      foods: restaurant.foods 
    });
    
    // Calculate total from restaurant foods
    const totalAmount = restaurant.foods.reduce((sum, food) => sum + food.price, 0);
    
    setShowOrderPopup(false);
    
    // Navigate to order placed page with order data
    navigate('/order-placed', { 
      state: { 
        orderData: {
          ...orderData,
          restaurant,
          foods: restaurant.foods,
          totalAmount: totalAmount
        },
        fromCart: false
      }
    });
  };

  // Calculate total amount from all foods
  const totalAmount = restaurant.foods.reduce((sum, food) => sum + food.price, 0);

  return (
    <div style={styles.page}>
      <Header />
      
      <div 
        style={styles.backHome} 
        onClick={() => navigate('/restaurants')}
        onMouseOver={(e) => {
          e.target.style.background = '#f0f0f0';
          e.target.style.color = '#333';
          e.target.style.transform = 'translateX(-4px)';
        }}
        onMouseOut={(e) => {
          e.target.style.background = 'white';
          e.target.style.color = '#666';
          e.target.style.transform = 'translateX(0)';
        }}
      >
        <FiArrowLeft /> Back to Restaurants
      </div>

      <div style={styles.restaurantHeader}>
        <div style={styles.restaurantBanner}>
          <img src={restaurant.image} alt={restaurant.name} style={styles.bannerImage} />
          <div style={styles.bannerOverlay}>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5rem', fontWeight: '800' }}>
              {restaurant.name}
            </h1>
            <div style={styles.restaurantInfo}>
              <span style={styles.rating}>
                <FiStar /> {restaurant.rating}
              </span>
              <span style={{
                ...styles.rating,
                background: 'rgba(255,255,255,0.2)'
              }}>
                <FiClock /> {restaurant.deliveryTime}
              </span>
              <span style={{
                ...styles.rating,
                background: 'rgba(255,255,255,0.2)'
              }}>
                {restaurant.price}
              </span>
            </div>
            <p style={{ margin: '5px 0', fontSize: '1.1rem', opacity: '0.9' }}>
              {restaurant.cuisine}
            </p>
            <p style={{ margin: '5px 0', fontSize: '1rem', opacity: '0.8' }}>
              {restaurant.location}
            </p>
          </div>
        </div>
      </div>

      <div style={styles.foodsContainer}>
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Menu</h2>
        <div style={styles.foodsGrid}>
          {restaurant.foods.map(food => (
            <div 
              key={food.id} 
              style={styles.foodCard}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img src={food.image} alt={food.name} style={styles.foodCardImage} />
              <div style={styles.foodCardInfo}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>{food.name}</h4>
                <p style={styles.foodPrice}>₹{food.price}</p>
                <button 
                  style={styles.addToCartBtn}
                  onClick={() => handleAddToCart(food)}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                  <FiShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.orderNowSection}>
        <button 
          style={styles.orderNowBtn}
          onClick={handleOrderNow}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Order Now
        </button>
      </div>

      <OrderPopup
        isOpen={showOrderPopup}
        onClose={() => setShowOrderPopup(false)}
        onSubmit={handleOrderSubmit}
        totalAmount={totalAmount}
        itemsCount={restaurant.foods.length}
      />

      <Footer />
      <style jsx="true">{`
        @keyframes pulse {
          0% { box-shadow: 0 5px 20px rgba(255,107,53,0.3); }
          50% { box-shadow: 0 5px 30px rgba(255,107,53,0.5); }
          100% { box-shadow: 0 5px 20px rgba(255,107,53,0.3); }
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
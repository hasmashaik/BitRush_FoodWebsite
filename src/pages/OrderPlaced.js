// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiCheckCircle, FiHome, FiShoppingBag, FiClock } from 'react-icons/fi';
// import Header from '../components/Header';
// import Footer from '../components/Footer';

// const OrderPlaced = () => {
//   const navigate = useNavigate();
//   const orderId = `SWG${Date.now().toString().slice(-8)}`;

//   return (
//     <div className="order-placed-page page-transition">
//       <Header />
      
//       <div className="order-placed-container">
//         <div className="order-success-card fade-in">
//           <div className="success-icon-container">
//             <FiCheckCircle className="success-icon bounce" />
//           </div>
          
//           <h1>Order Placed Successfully!</h1>
//           <p className="order-message">
//             Your order has been confirmed and will be delivered soon.
//           </p>
          
//           <div className="order-details-card">
//             <div className="order-id">
//               <h3>Order ID</h3>
//               <p className="order-id-value">{orderId}</p>
//             </div>
            
//             <div className="delivery-info">
//               <div className="info-item">
//                 <FiClock className="info-icon" />
//                 <div>
//                   <h4>Estimated Delivery</h4>
//                   <p className="info-value">30-40 minutes</p>
//                 </div>
//               </div>
              
//               <div className="info-item">
//                 <FiShoppingBag className="info-icon" />
//                 <div>
//                   <h4>Items Ordered</h4>
//                   <p className="info-value">3 items</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="order-actions">
//             <button 
//               className="track-order-btn"
//               onClick={() => alert('Tracking feature coming soon!')}
//             >
//               Track Order
//             </button>
            
//             <button 
//               className="back-to-home-btn"
//               onClick={() => navigate('/')}
//             >
//               <FiHome /> Back to Home
//             </button>
//           </div>
//         </div>
//       </div>
      
//       <Footer />
//     </div>
//   );
// };

// export default OrderPlaced;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiHome, FiShoppingBag, FiClock, FiMapPin } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';

const OrderPlaced = () => {
  const navigate = useNavigate();
  const orderId = `SWG${Date.now().toString().slice(-8)}`;

  return (
    <div className="order-placed-page">
      <Header />
      
      <div className="order-placed-container">
        <div className="success-header">
          <div className="back-to-home-small" onClick={() => navigate('/')}>
            <FiHome /> Home
          </div>
        </div>
        
        <div className="order-success-card">
          <div className="success-icon-container">
            <FiCheckCircle className="success-icon" />
          </div>
          
          <h1 className="order-success-title">Order Placed Successfully!</h1>
          <p className="order-success-message">
            Your order has been confirmed and will be delivered soon.
          </p>
          
          <div className="order-details-container">
            <div className="order-details-card">
              <div className="order-detail-row">
                <span className="order-detail-label">Order ID</span>
                <span className="order-detail-value highlight">{orderId}</span>
              </div>
              
              <div className="order-detail-row">
                <div className="detail-with-icon">
                  <FiClock className="detail-icon" />
                  <span className="order-detail-label">Estimated Delivery</span>
                </div>
                <span className="order-detail-value">30-40 minutes</span>
              </div>
              
              <div className="order-detail-row">
                <div className="detail-with-icon">
                  <FiShoppingBag className="detail-icon" />
                  <span className="order-detail-label">Items Ordered</span>
                </div>
                <span className="order-detail-value">3 items</span>
              </div>
              
              <div className="order-detail-row">
                <div className="detail-with-icon">
                  <FiMapPin className="detail-icon" />
                  <span className="order-detail-label">Delivery Address</span>
                </div>
                <span className="order-detail-value">123 Main Street, Hyderabad</span>
              </div>
            </div>
            
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-item">
                <span>Food Total</span>
                <span>₹340</span>
              </div>
              <div className="summary-item">
                <span>Delivery Fee</span>
                <span>₹40</span>
              </div>
              <div className="summary-item">
                <span>Taxes & Charges</span>
                <span>₹17.00</span>
              </div>
              <div className="summary-total">
                <span>Total Amount</span>
                <span>₹397.00</span>
              </div>
            </div>
          </div>
          
          <div className="order-actions">
            <button 
              className="track-order-btn"
              onClick={() => navigate('/track-order')}
            >
              Track Your Order
            </button>
            
            <button 
              className="continue-shopping-btn"
              onClick={() => navigate('/restaurants')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default OrderPlaced;
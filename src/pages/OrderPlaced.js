// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiCheckCircle, FiHome, FiShoppingBag, FiClock, FiMapPin } from 'react-icons/fi';
// import Header from '../components/Header';
// import Footer from '../components/Footer';

// const OrderPlaced = () => {
//   const navigate = useNavigate();
//   const orderId = `SWG${Date.now().toString().slice(-8)}`;

//   return (
//     <div className="order-placed-page">
//       <Header />
      
//       <div className="order-placed-container">
//         <div className="success-header">
//           <div className="back-to-home-small" onClick={() => navigate('/')}>
//             <FiHome /> Home
//           </div>
//         </div>
        
//         <div className="order-success-card">
//           <div className="success-icon-container">
//             <FiCheckCircle className="success-icon" />
//           </div>
          
//           <h1 className="order-success-title">Order Placed Successfully!</h1>
//           <p className="order-success-message">
//             Your order has been confirmed and will be delivered soon.
//           </p>
          
//           <div className="order-details-container">
//             <div className="order-details-card">
//               <div className="order-detail-row">
//                 <span className="order-detail-label">Order ID</span>
//                 <span className="order-detail-value highlight">{orderId}</span>
//               </div>
              
//               <div className="order-detail-row">
//                 <div className="detail-with-icon">
//                   <FiClock className="detail-icon" />
//                   <span className="order-detail-label">Estimated Delivery</span>
//                 </div>
//                 <span className="order-detail-value">30-40 minutes</span>
//               </div>
              
//               <div className="order-detail-row">
//                 <div className="detail-with-icon">
//                   <FiShoppingBag className="detail-icon" />
//                   <span className="order-detail-label">Items Ordered</span>
//                 </div>
//                 <span className="order-detail-value">3 items</span>
//               </div>
              
//               <div className="order-detail-row">
//                 <div className="detail-with-icon">
//                   <FiMapPin className="detail-icon" />
//                   <span className="order-detail-label">Delivery Address</span>
//                 </div>
//                 <span className="order-detail-value">123 Main Street, Hyderabad</span>
//               </div>
//             </div>
            
//             <div className="order-summary">
//               <h3>Order Summary</h3>
//               <div className="summary-item">
//                 <span>Food Total</span>
//                 <span>₹340</span>
//               </div>
//               <div className="summary-item">
//                 <span>Delivery Fee</span>
//                 <span>₹40</span>
//               </div>
//               <div className="summary-item">
//                 <span>Taxes & Charges</span>
//                 <span>₹17.00</span>
//               </div>
//               <div className="summary-total">
//                 <span>Total Amount</span>
//                 <span>₹397.00</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="order-actions">
//             <button 
//               className="track-order-btn"
//               onClick={() => navigate('/track-order')}
//             >
//               Track Your Order
//             </button>
            
//             <button 
//               className="continue-shopping-btn"
//               onClick={() => navigate('/restaurants')}
//             >
//               Continue Shopping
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
import { useNavigate, useLocation } from 'react-router-dom';
import { FiCheckCircle, FiHome, FiShoppingBag, FiClock, FiMapPin, FiDollarSign } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';

const OrderPlaced = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get order data from navigation state
  const orderData = location.state?.orderData || {};
  const fromCart = location.state?.fromCart || false;
  
  // Generate unique order ID
  const orderId = `ORD${Date.now().toString().slice(-8)}`;
  
  // Calculate values based on source
  let itemsCount = 0;
  let totalAmount = 0;
  let deliveryAddress = '123 Main Street, Hyderabad'; // Default
  
  if (fromCart && orderData.items) {
    itemsCount = orderData.items.reduce((count, item) => count + item.quantity, 0);
    totalAmount = orderData.grandTotal || 0;
    deliveryAddress = orderData.address || deliveryAddress;
  } else if (orderData.restaurant) {
    // From ProductionDetail
    itemsCount = orderData.restaurant?.foods?.length || 0;
    totalAmount = orderData.totalAmount || 0;
    deliveryAddress = orderData.address || deliveryAddress;
  }

  const deliveryFee = fromCart ? 40 : 40;
  const tax = fromCart ? (totalAmount - deliveryFee) * 0.05 : totalAmount * 0.05;
  const foodTotal = fromCart ? (totalAmount - deliveryFee - tax) : totalAmount;

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px'
    },
    successHeader: {
      marginBottom: '20px'
    },
    backToHomeSmall: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 20px',
      background: 'rgba(255,255,255,0.2)',
      color: 'white',
      borderRadius: '50px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      fontSize: '0.9rem'
    },
    successCard: {
      background: 'white',
      borderRadius: '25px',
      padding: '40px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
      textAlign: 'center'
    },
    successIconContainer: {
      marginBottom: '30px'
    },
    successIcon: {
      fontSize: '80px',
      color: '#4CAF50'
    },
    successTitle: {
      fontSize: '2.5rem',
      fontWeight: '800',
      marginBottom: '15px',
      color: '#333'
    },
    successMessage: {
      fontSize: '1.1rem',
      color: '#666',
      marginBottom: '40px',
      lineHeight: '1.6'
    },
    orderDetailsContainer: {
      background: '#f8f9fa',
      borderRadius: '15px',
      padding: '30px',
      marginBottom: '40px'
    },
    orderDetailsCard: {
      marginBottom: '30px'
    },
    orderDetailRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 0',
      borderBottom: '1px solid #eee'
    },
    detailWithIcon: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    detailIcon: {
      color: '#ff6b35'
    },
    orderDetailLabel: {
      color: '#666',
      fontSize: '0.95rem'
    },
    orderDetailValue: {
      fontWeight: '600',
      color: '#333'
    },
    highlight: {
      color: '#ff6b35',
      fontWeight: '700',
      fontSize: '1.1rem'
    },
    orderSummary: {
      background: 'white',
      borderRadius: '12px',
      padding: '25px',
      marginTop: '20px'
    },
    summaryItem: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px 0',
      borderBottom: '1px solid #f0f0f0'
    },
    summaryTotal: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '15px 0',
      marginTop: '10px',
      borderTop: '2px solid #333',
      fontSize: '1.2rem',
      fontWeight: '700'
    },
    orderActions: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'center'
    },
    actionBtn: {
      padding: '15px 35px',
      fontSize: '1rem',
      fontWeight: '600',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: 'none'
    },
    trackOrderBtn: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    continueShoppingBtn: {
      background: '#f8f9fa',
      color: '#333',
      border: '2px solid #e0e0e0'
    }
  };

  return (
    <div style={styles.page}>
      <Header />
      
      <div style={styles.container}>
        <div style={styles.successHeader}>
          <div 
            style={styles.backToHomeSmall}
            onClick={() => navigate('/')}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <FiHome /> Home
          </div>
        </div>
        
        <div style={styles.successCard}>
          <div style={styles.successIconContainer}>
            <FiCheckCircle style={styles.successIcon} />
          </div>
          
          <h1 style={styles.successTitle}>Order Placed Successfully!</h1>
          <p style={styles.successMessage}>
            Your order has been confirmed and will be delivered soon.
            {fromCart ? ' We\'re preparing your food items.' : ' The restaurant has received your order.'}
          </p>
          
          <div style={styles.orderDetailsContainer}>
            <div style={styles.orderDetailsCard}>
              <div style={styles.orderDetailRow}>
                <span style={styles.orderDetailLabel}>Order ID</span>
                <span style={{...styles.orderDetailValue, ...styles.highlight}}>{orderId}</span>
              </div>
              
              <div style={styles.orderDetailRow}>
                <div style={styles.detailWithIcon}>
                  <FiClock style={styles.detailIcon} />
                  <span style={styles.orderDetailLabel}>Estimated Delivery</span>
                </div>
                <span style={styles.orderDetailValue}>30-40 minutes</span>
              </div>
              
              <div style={styles.orderDetailRow}>
                <div style={styles.detailWithIcon}>
                  <FiShoppingBag style={styles.detailIcon} />
                  <span style={styles.orderDetailLabel}>Items Ordered</span>
                </div>
                <span style={styles.orderDetailValue}>{itemsCount} item{itemsCount !== 1 ? 's' : ''}</span>
              </div>
              
              <div style={styles.orderDetailRow}>
                <div style={styles.detailWithIcon}>
                  <FiMapPin style={styles.detailIcon} />
                  <span style={styles.orderDetailLabel}>Delivery Address</span>
                </div>
                <span style={styles.orderDetailValue}>{deliveryAddress}</span>
              </div>
            </div>
            
            <div style={styles.orderSummary}>
              <h3 style={{ marginBottom: '20px', color: '#333' }}>Order Summary</h3>
              <div style={styles.summaryItem}>
                <span>Food Total</span>
                <span>₹{foodTotal.toFixed(2)}</span>
              </div>
              <div style={styles.summaryItem}>
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div style={styles.summaryItem}>
                <span>Taxes & Charges</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div style={styles.summaryTotal}>
                <span>Total Amount</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          <div style={styles.orderActions}>
            <button 
              style={{...styles.actionBtn, ...styles.trackOrderBtn}}
              onClick={() => navigate('/track-order')}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Track Your Order
            </button>
            
            <button 
              style={{...styles.actionBtn, ...styles.continueShoppingBtn}}
              onClick={() => navigate('/restaurants')}
              onMouseOver={(e) => {
                e.target.style.background = '#e0e0e0';
                e.target.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = '#f8f9fa';
                e.target.style.transform = 'translateY(0)';
              }}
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
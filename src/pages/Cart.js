// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';
// import { FiArrowLeft, FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
// import Header from '../components/Header';
// import Footer from '../components/Footer';

// const Cart = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { items } = useSelector(state => state.cart);

//   const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//   const deliveryFee = 40;
//   const tax = totalAmount * 0.05;
//   const grandTotal = totalAmount + deliveryFee + tax;

//   const handlePlaceOrder = () => {
//     dispatch(clearCart());
//     navigate('/order-placed');
//   };

//   if (items.length === 0) {
//     return (
//       <div className="cart-page">
//         <Header />
//         <div className="empty-cart">
//           <div className="back-home-container">
//             <div className="back-home" onClick={() => navigate('/')}>
//               <FiArrowLeft /> Back to Home
//             </div>
//           </div>
//           <div className="empty-cart-content">
//             <h2>Your cart is empty</h2>
//             <p>Add items from restaurants to get started</p>
//             <button className="browse-btn" onClick={() => navigate('/restaurants')}>
//               Browse Restaurants
//             </button>
//           </div>
//         </div>
//         <Footer />
//       </div>
//     );
//   }

//   return (
//     <div className="cart-page">
//       <Header />
      
//       <div className="cart-main-container">
//         <div className="back-home-container">
//           <div className="back-home" onClick={() => navigate('/')}>
//             <FiArrowLeft /> Back to Home
//           </div>
//         </div>

//         <div className="cart-container">
//           <h1 className="cart-title">Your Cart</h1>
          
//           <div className="cart-content">
//             <div className="cart-items-section">
//               <h2 className="order-items-title">
//                 Order Items ({items.reduce((count, item) => count + item.quantity, 0)})
//               </h2>
//               <div className="cart-items-list">
//                 {items.map(item => (
//                   <div key={item.id} className="cart-item-card">
//                     <div className="cart-item-info">
//                       <h3 className="cart-item-name">{item.name}</h3>
//                       <p className="cart-item-restaurant">From: {item.restaurantName}</p>
//                       <div className="cart-item-price">₹{item.price}</div>
//                     </div>
                    
//                     <div className="cart-item-controls">
//                       <div className="quantity-control">
//                         <button 
//                           onClick={() => dispatch(updateQuantity({ 
//                             id: item.id, 
//                             quantity: Math.max(1, item.quantity - 1) 
//                           }))}
//                           className="qty-btn minus"
//                         >
//                           <FiMinus />
//                         </button>
//                         <span className="item-quantity">{item.quantity}</span>
//                         <button 
//                           onClick={() => dispatch(updateQuantity({ 
//                             id: item.id, 
//                             quantity: item.quantity + 1 
//                           }))}
//                           className="qty-btn plus"
//                         >
//                           <FiPlus />
//                         </button>
//                       </div>
                      
//                       <div className="item-total-amount">₹{item.price * item.quantity}</div>
                      
//                       <button 
//                         onClick={() => dispatch(removeFromCart(item.id))}
//                         className="remove-item-btn"
//                         aria-label="Remove item"
//                       >
//                         <FiTrash2 />
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="cart-summary-section">
//               <div className="cart-summary-card">
//                 <h2 className="bill-title">Bill Details</h2>
                
//                 <div className="bill-details">
//                   <div className="bill-row">
//                     <span className="bill-label">Item Total</span>
//                     <span className="bill-value">₹{totalAmount}</span>
//                   </div>
                  
//                   <div className="bill-row">
//                     <span className="bill-label">Delivery Fee</span>
//                     <span className="bill-value">₹{deliveryFee}</span>
//                   </div>
                  
//                   <div className="bill-row">
//                     <span className="bill-label">GST and Restaurant Charges</span>
//                     <span className="bill-value">₹{tax.toFixed(2)}</span>
//                   </div>
                  
//                   <div className="bill-total-row">
//                     <span className="total-label">Total Amount</span>
//                     <span className="total-value">₹{grandTotal.toFixed(2)}</span>
//                   </div>
//                 </div>
                
//                 <button className="place-order-btn" onClick={handlePlaceOrder}>
//                   Place Order
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Cart;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';
import { FiArrowLeft, FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';
import OrderPopup from '../components/OrderPopup';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);
  
  const [showOrderPopup, setShowOrderPopup] = useState(false);

  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 40;
  const tax = totalAmount * 0.05;
  const grandTotal = totalAmount + deliveryFee + tax;
  const itemsCount = items.reduce((count, item) => count + item.quantity, 0);

  const styles = {
    page: {
      minHeight: '100vh',
      background: '#f8f9fa'
    },
    emptyCart: {
      padding: '40px 20px',
      textAlign: 'center'
    },
    backHomeContainer: {
      padding: '20px'
    },
    backHome: {
      padding: '12px 20px',
      background: 'white',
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
    emptyCartContent: {
      maxWidth: '400px',
      margin: '60px auto',
      padding: '40px',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    },
    browseBtn: {
      padding: '12px 30px',
      background: 'linear-gradient(135deg, #ff6b35, #ff4757)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '20px',
      transition: 'all 0.2s ease'
    },
    cartMainContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px'
    },
    cartTitle: {
      fontSize: '2.5rem',
      fontWeight: '800',
      marginBottom: '30px',
      color: '#333'
    },
    cartContent: {
      display: 'grid',
      gridTemplateColumns: '1fr 400px',
      gap: '30px'
    },
    cartItemsSection: {
      background: 'white',
      borderRadius: '20px',
      padding: '25px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
    },
    orderItemsTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      marginBottom: '20px',
      color: '#333'
    },
    cartItemsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    cartItemCard: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px',
      border: '1px solid #eee',
      borderRadius: '12px',
      transition: 'all 0.2s ease'
    },
    cartItemInfo: {
      flex: 1
    },
    cartItemName: {
      margin: '0 0 8px 0',
      fontSize: '1.1rem',
      fontWeight: '600'
    },
    cartItemRestaurant: {
      margin: '0 0 10px 0',
      color: '#666',
      fontSize: '0.9rem'
    },
    cartItemPrice: {
      fontSize: '1.1rem',
      fontWeight: '700',
      color: '#ff6b35'
    },
    cartItemControls: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    },
    quantityControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: '#f8f9fa',
      padding: '5px 10px',
      borderRadius: '25px'
    },
    qtyBtn: {
      width: '30px',
      height: '30px',
      borderRadius: '50%',
      border: 'none',
      background: 'white',
      color: '#333',
      fontSize: '1rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      transition: 'all 0.2s ease'
    },
    itemQuantity: {
      minWidth: '30px',
      textAlign: 'center',
      fontWeight: '600'
    },
    itemTotalAmount: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#333',
      minWidth: '80px',
      textAlign: 'right'
    },
    removeItemBtn: {
      background: 'none',
      border: 'none',
      color: '#ff4757',
      fontSize: '1.2rem',
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '50%',
      transition: 'all 0.2s ease'
    },
    cartSummarySection: {
      position: 'sticky',
      top: '20px',
      height: 'fit-content'
    },
    cartSummaryCard: {
      background: 'white',
      borderRadius: '20px',
      padding: '25px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
    },
    billTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      marginBottom: '25px',
      color: '#333'
    },
    billDetails: {
      marginBottom: '30px'
    },
    billRow: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: '1px solid #eee'
    },
    billLabel: {
      color: '#666'
    },
    billValue: {
      fontWeight: '600',
      color: '#333'
    },
    billTotalRow: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '15px 0',
      marginTop: '10px',
      borderTop: '2px solid #333',
      borderBottom: 'none'
    },
    totalLabel: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#333'
    },
    totalValue: {
      fontSize: '1.4rem',
      fontWeight: '800',
      color: '#ff6b35'
    },
    placeOrderBtn: {
      width: '100%',
      padding: '16px',
      background: 'linear-gradient(135deg, #ff6b35, #ff4757)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 5px 15px rgba(255,107,53,0.3)'
    }
  };

  if (items.length === 0) {
    return (
      <div style={styles.page}>
        <Header />
        <div style={styles.emptyCart}>
          <div style={styles.backHomeContainer}>
            <div 
              style={styles.backHome}
              onClick={() => navigate('/')}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#f0f0f0';
                e.currentTarget.style.transform = 'translateX(-4px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <FiArrowLeft /> Back to Home
            </div>
          </div>
          <div style={styles.emptyCartContent}>
            <h2 style={{ marginBottom: '10px' }}>Your cart is empty</h2>
            <p style={{ color: '#666', marginBottom: '30px' }}>
              Add items from restaurants to get started
            </p>
            <button 
              style={styles.browseBtn}
              onClick={() => navigate('/restaurants')}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              Browse Restaurants
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handlePlaceOrder = () => {
    setShowOrderPopup(true);
  };

  const handleOrderSubmit = (orderData) => {
    // Here you would typically send orderData to your backend
    console.log('Order submitted from cart:', { items, orderData, grandTotal });
    
    // Create order summary
    const orderSummary = {
      items: items,
      totalAmount: totalAmount,
      deliveryFee: deliveryFee,
      tax: tax,
      grandTotal: grandTotal,
      ...orderData
    };
    
    // Clear cart
    dispatch(clearCart());
    setShowOrderPopup(false);
    
    // Navigate to order placed page with order data
    navigate('/order-placed', { 
      state: { 
        orderData: orderSummary,
        fromCart: true
      }
    });
  };

  return (
    <div style={styles.page}>
      <Header />
      
      <div style={styles.cartMainContainer}>
        <div style={styles.backHomeContainer}>
          <div 
            style={styles.backHome}
            onClick={() => navigate('/')}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#f0f0f0';
              e.currentTarget.style.transform = 'translateX(-4px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <FiArrowLeft /> Back to Home
          </div>
        </div>

        <div>
          <h1 style={styles.cartTitle}>Your Cart</h1>
          
          <div style={styles.cartContent}>
            <div style={styles.cartItemsSection}>
              <h2 style={styles.orderItemsTitle}>
                Order Items ({itemsCount})
              </h2>
              <div style={styles.cartItemsList}>
                {items.map(item => (
                  <div 
                    key={item.id} 
                    style={styles.cartItemCard}
                    onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)'}
                    onMouseOut={(e) => e.currentTarget.style.boxShadow = 'none'}
                  >
                    <div style={styles.cartItemInfo}>
                      <h3 style={styles.cartItemName}>{item.name}</h3>
                      <p style={styles.cartItemRestaurant}>From: {item.restaurantName}</p>
                      <div style={styles.cartItemPrice}>₹{item.price}</div>
                    </div>
                    
                    <div style={styles.cartItemControls}>
                      <div style={styles.quantityControl}>
                        <button 
                          onClick={() => dispatch(updateQuantity({ 
                            id: item.id, 
                            quantity: Math.max(1, item.quantity - 1) 
                          }))}
                          style={styles.qtyBtn}
                          onMouseOver={(e) => e.target.style.background = '#ff6b35'}
                          onMouseOut={(e) => e.target.style.background = 'white'}
                        >
                          <FiMinus />
                        </button>
                        <span style={styles.itemQuantity}>{item.quantity}</span>
                        <button 
                          onClick={() => dispatch(updateQuantity({ 
                            id: item.id, 
                            quantity: item.quantity + 1 
                          }))}
                          style={styles.qtyBtn}
                          onMouseOver={(e) => e.target.style.background = '#ff6b35'}
                          onMouseOut={(e) => e.target.style.background = 'white'}
                        >
                          <FiPlus />
                        </button>
                      </div>
                      
                      <div style={styles.itemTotalAmount}>₹{item.price * item.quantity}</div>
                      
                      <button 
                        onClick={() => dispatch(removeFromCart(item.id))}
                        style={styles.removeItemBtn}
                        onMouseOver={(e) => e.target.style.background = '#ffeaea'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.cartSummarySection}>
              <div style={styles.cartSummaryCard}>
                <h2 style={styles.billTitle}>Bill Details</h2>
                
                <div style={styles.billDetails}>
                  <div style={styles.billRow}>
                    <span style={styles.billLabel}>Item Total</span>
                    <span style={styles.billValue}>₹{totalAmount}</span>
                  </div>
                  
                  <div style={styles.billRow}>
                    <span style={styles.billLabel}>Delivery Fee</span>
                    <span style={styles.billValue}>₹{deliveryFee}</span>
                  </div>
                  
                  <div style={styles.billRow}>
                    <span style={styles.billLabel}>GST and Restaurant Charges</span>
                    <span style={styles.billValue}>₹{tax.toFixed(2)}</span>
                  </div>
                  
                  <div style={styles.billTotalRow}>
                    <span style={styles.totalLabel}>Total Amount</span>
                    <span style={styles.totalValue}>₹{grandTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                <button 
                  style={styles.placeOrderBtn}
                  onClick={handlePlaceOrder}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(255,107,53,0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 5px 15px rgba(255,107,53,0.3)';
                  }}
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OrderPopup
        isOpen={showOrderPopup}
        onClose={() => setShowOrderPopup(false)}
        onSubmit={handleOrderSubmit}
        totalAmount={grandTotal}
        itemsCount={itemsCount}
      />

      <Footer />
    </div>
  );
};

export default Cart;
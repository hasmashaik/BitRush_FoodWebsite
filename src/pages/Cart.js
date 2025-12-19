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
//           <div className="back-home" onClick={() => navigate('/')}>
//             <FiArrowLeft /> Back to Home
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
      
//       <div className="back-home" onClick={() => navigate('/')}>
//         <FiArrowLeft /> Back to Home
//       </div>

//       <div className="cart-container">
//         <h1>Your Cart</h1>
        
//         <div className="cart-content">
//           <div className="cart-items-section">
//             <h2>Order Items ({items.reduce((count, item) => count + item.quantity, 0)})</h2>
//             <div className="cart-items-list">
//               {items.map(item => (
//                 <div key={item.id} className="cart-item-card">
//                   <div className="cart-item-info">
//                     <h3 className="cart-item-name">{item.name}</h3>
//                     <p className="cart-item-restaurant">From: {item.restaurantName}</p>
//                     <div className="cart-item-price">₹{item.price}</div>
//                   </div>
                  
//                   <div className="cart-item-controls">
//                     <div className="quantity-control">
//                       <button 
//                         onClick={() => dispatch(updateQuantity({ 
//                           id: item.id, 
//                           quantity: Math.max(1, item.quantity - 1) 
//                         }))}
//                         className="qty-btn minus"
//                       >
//                         <FiMinus />
//                       </button>
//                       <span className="item-quantity">{item.quantity}</span>
//                       <button 
//                         onClick={() => dispatch(updateQuantity({ 
//                           id: item.id, 
//                           quantity: item.quantity + 1 
//                         }))}
//                         className="qty-btn plus"
//                       >
//                         <FiPlus />
//                       </button>
//                     </div>
                    
//                     <div className="item-total-amount">₹{item.price * item.quantity}</div>
                    
//                     <button 
//                       onClick={() => dispatch(removeFromCart(item.id))}
//                       className="remove-item-btn"
//                       aria-label="Remove item"
//                     >
//                       <FiTrash2 />
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="cart-summary-section">
//             <div className="cart-summary-card">
//               <h2>Bill Details</h2>
              
//               <div className="bill-details">
//                 <div className="bill-row">
//                   <span className="bill-label">Item Total</span>
//                   <span className="bill-value">₹{totalAmount}</span>
//                 </div>
                
//                 <div className="bill-row">
//                   <span className="bill-label">Delivery Fee</span>
//                   <span className="bill-value">₹{deliveryFee}</span>
//                 </div>
                
//                 <div className="bill-row">
//                   <span className="bill-label">GST and Restaurant Charges</span>
//                   <span className="bill-value">₹{tax.toFixed(2)}</span>
//                 </div>
                
//                 <div className="bill-total-row">
//                   <span className="total-label">Total Amount</span>
//                   <span className="total-value">₹{grandTotal.toFixed(2)}</span>
//                 </div>
//               </div>
              
//               <button className="place-order-btn" onClick={handlePlaceOrder}>
//                 Place Order
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Cart;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';
import { FiArrowLeft, FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);

  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 40;
  const tax = totalAmount * 0.05;
  const grandTotal = totalAmount + deliveryFee + tax;

  const handlePlaceOrder = () => {
    dispatch(clearCart());
    navigate('/order-placed');
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <Header />
        <div className="empty-cart">
          <div className="back-home-container">
            <div className="back-home" onClick={() => navigate('/')}>
              <FiArrowLeft /> Back to Home
            </div>
          </div>
          <div className="empty-cart-content">
            <h2>Your cart is empty</h2>
            <p>Add items from restaurants to get started</p>
            <button className="browse-btn" onClick={() => navigate('/restaurants')}>
              Browse Restaurants
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="cart-page">
      <Header />
      
      <div className="cart-main-container">
        <div className="back-home-container">
          <div className="back-home" onClick={() => navigate('/')}>
            <FiArrowLeft /> Back to Home
          </div>
        </div>

        <div className="cart-container">
          <h1 className="cart-title">Your Cart</h1>
          
          <div className="cart-content">
            <div className="cart-items-section">
              <h2 className="order-items-title">
                Order Items ({items.reduce((count, item) => count + item.quantity, 0)})
              </h2>
              <div className="cart-items-list">
                {items.map(item => (
                  <div key={item.id} className="cart-item-card">
                    <div className="cart-item-info">
                      <h3 className="cart-item-name">{item.name}</h3>
                      <p className="cart-item-restaurant">From: {item.restaurantName}</p>
                      <div className="cart-item-price">₹{item.price}</div>
                    </div>
                    
                    <div className="cart-item-controls">
                      <div className="quantity-control">
                        <button 
                          onClick={() => dispatch(updateQuantity({ 
                            id: item.id, 
                            quantity: Math.max(1, item.quantity - 1) 
                          }))}
                          className="qty-btn minus"
                        >
                          <FiMinus />
                        </button>
                        <span className="item-quantity">{item.quantity}</span>
                        <button 
                          onClick={() => dispatch(updateQuantity({ 
                            id: item.id, 
                            quantity: item.quantity + 1 
                          }))}
                          className="qty-btn plus"
                        >
                          <FiPlus />
                        </button>
                      </div>
                      
                      <div className="item-total-amount">₹{item.price * item.quantity}</div>
                      
                      <button 
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="remove-item-btn"
                        aria-label="Remove item"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cart-summary-section">
              <div className="cart-summary-card">
                <h2 className="bill-title">Bill Details</h2>
                
                <div className="bill-details">
                  <div className="bill-row">
                    <span className="bill-label">Item Total</span>
                    <span className="bill-value">₹{totalAmount}</span>
                  </div>
                  
                  <div className="bill-row">
                    <span className="bill-label">Delivery Fee</span>
                    <span className="bill-value">₹{deliveryFee}</span>
                  </div>
                  
                  <div className="bill-row">
                    <span className="bill-label">GST and Restaurant Charges</span>
                    <span className="bill-value">₹{tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="bill-total-row">
                    <span className="total-label">Total Amount</span>
                    <span className="total-value">₹{grandTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                <button className="place-order-btn" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
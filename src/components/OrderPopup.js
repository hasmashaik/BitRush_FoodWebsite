import React, { useState } from 'react';

const OrderPopup = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  totalAmount = 0,
  itemsCount = 0,
  defaultName = '', 
  defaultPhone = '', 
  defaultAddress = '' 
}) => {
  const [orderDetails, setOrderDetails] = useState({
    name: defaultName,
    phone: defaultPhone,
    address: defaultAddress,
    instructions: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(orderDetails);
  };

  if (!isOpen) return null;

  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '20px',
      animation: 'fadeIn 0.3s ease'
    },
    content: {
      background: 'white',
      borderRadius: '16px',
      padding: '30px',
      width: '100%',
      maxWidth: '500px',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
      position: 'relative',
      animation: 'slideUp 0.4s ease'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '25px'
    },
    title: {
      margin: 0,
      color: '#333',
      fontSize: '1.8rem',
      fontWeight: '700'
    },
    closeBtn: {
      background: 'none',
      border: 'none',
      fontSize: '28px',
      color: '#666',
      cursor: 'pointer',
      padding: 0,
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease'
    },
    orderInfo: {
      backgroundColor: '#f8f9fa',
      padding: '15px',
      borderRadius: '10px',
      marginBottom: '20px',
      fontSize: '0.9rem'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontWeight: '600',
      color: '#444',
      fontSize: '0.95rem'
    },
    input: {
      padding: '12px 16px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.2s ease',
      fontFamily: 'inherit'
    },
    textarea: {
      padding: '12px 16px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.2s ease',
      fontFamily: 'inherit',
      resize: 'vertical',
      minHeight: '80px'
    },
    actions: {
      display: 'flex',
      gap: '12px',
      marginTop: '10px',
      paddingTop: '20px',
      borderTop: '1px solid #eee'
    },
    primaryBtn: {
      padding: '14px 24px',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      border: 'none',
      flex: 1,
      textAlign: 'center',
      background: 'linear-gradient(135deg, #ff6b35, #ff4757)',
      color: 'white'
    },
    secondaryBtn: {
      padding: '14px 24px',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      border: 'none',
      flex: 1,
      textAlign: 'center',
      background: '#f5f5f5',
      color: '#666'
    }
  };

  return (
    <div 
      className="popup-overlay" 
      style={styles.overlay}
      onClick={(e) => e.target.className === 'popup-overlay' && onClose()}
    >
      <div style={styles.content}>
        <div style={styles.header}>
          <h2 style={styles.title}>Order Details</h2>
          <button 
            style={styles.closeBtn} 
            onClick={onClose}
            onMouseOver={(e) => e.target.style.backgroundColor = '#f5f5f5'}
            onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
          >
            ×
          </button>
        </div>
        
        {totalAmount > 0 && (
          <div style={styles.orderInfo}>
            Order Total: ₹{totalAmount} • {itemsCount} item{itemsCount !== 1 ? 's' : ''}
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name*</label>
            <input
              type="text"
              required
              value={orderDetails.name}
              onChange={(e) => setOrderDetails({...orderDetails, name: e.target.value})}
              placeholder="Enter your name"
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#ff6b35'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Phone Number *</label>
            <input
              type="tel"
              required
              value={orderDetails.phone}
              onChange={(e) => setOrderDetails({...orderDetails, phone: e.target.value})}
              placeholder="Enter your phone number"
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#ff6b35'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Delivery Address *</label>
            <textarea
              required
              value={orderDetails.address}
              onChange={(e) => setOrderDetails({...orderDetails, address: e.target.value})}
              placeholder="Enter your complete delivery address"
              rows="3"
              style={styles.textarea}
              onFocus={(e) => e.target.style.borderColor = '#ff6b35'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Special Instructions (Optional)</label>
            <textarea
              value={orderDetails.instructions}
              onChange={(e) => setOrderDetails({...orderDetails, instructions: e.target.value})}
              placeholder="Any special instructions for delivery or preparation"
              rows="2"
              style={styles.textarea}
              onFocus={(e) => e.target.style.borderColor = '#ff6b35'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>
          
          <div style={styles.actions}>
            <button 
              type="button" 
              style={styles.secondaryBtn}
              onClick={onClose}
              onMouseOver={(e) => e.target.style.background = '#e0e0e0'}
              onMouseOut={(e) => e.target.style.background = '#f5f5f5'}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              style={styles.primaryBtn}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Confirm Order
            </button>
          </div>
        </form>
      </div>
      <style jsx="true">{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 600px) {
          .popup-overlay {
            padding: 10px;
          }
        }
      `}</style>
    </div>
  );
};

export default OrderPopup;




import React from 'react';

const OrderConfirmation = ({ orderData, onNewOrder }) => {
  const { orderNumber, items, total, details, estimatedTime } = orderData;

  return (
    <div className="order-confirmation">
      <div className="confirmation-header">
        <div className="success-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your order. We're preparing your delicious meal!</p>
      </div>

      <div className="order-details-card">
        <div className="order-number">
          <h2>Order #{orderNumber}</h2>
          <div className="order-status">
            <span className="status-badge confirmed">Confirmed</span>
          </div>
        </div>

        <div className="order-info">
          <div className="info-section">
            <h3>Order Type</h3>
            <p>{details.orderType === 'delivery' ? '🚚 Delivery' : '🏪 Pickup'}</p>
          </div>
          
          <div className="info-section">
            <h3>Estimated Time</h3>
            <p className="estimated-time">{estimatedTime}</p>
          </div>
          
          <div className="info-section">
            <h3>Customer</h3>
            <p>{details.name}</p>
            <p>{details.phone}</p>
            <p>{details.email}</p>
          </div>

          {details.orderType === 'delivery' && details.address && (
            <div className="info-section">
              <h3>Delivery Address</h3>
              <p>{details.address}</p>
            </div>
          )}

          {details.specialInstructions && (
            <div className="info-section">
              <h3>Special Instructions</h3>
              <p className="special-instructions">{details.specialInstructions}</p>
            </div>
          )}
        </div>

        <div className="order-items">
          <h3>Order Items</h3>
          <div className="items-list">
            {items.map((item) => (
              <div key={item.id} className="confirmation-item">
                <div className="item-details">
                  <span className="item-name">{item.title}</span>
                  <span className="item-quantity">x{item.quantity}</span>
                </div>
                <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="order-total-section">
          <div className="total-breakdown">
            <div className="total-line">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            {details.orderType === 'delivery' && (
              <div className="total-line">
                <span>Delivery Fee:</span>
                <span>$3.99</span>
              </div>
            )}
            <div className="total-line">
              <span>Tax (8%):</span>
              <span>${(total * 0.08).toFixed(2)}</span>
            </div>
            <div className="total-line final-total">
              <span>Total Paid:</span>
              <span>${(total + (details.orderType === 'delivery' ? 3.99 : 0) + (total * 0.08)).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="confirmation-actions">
          <button className="track-order-btn">
            📱 Track Your Order
          </button>
          <button className="new-order-btn" onClick={onNewOrder}>
            🍽️ Place Another Order
          </button>
        </div>

        <div className="contact-info">
          <h3>Need Help?</h3>
          <p>Contact us at <strong>(555) 123-4567</strong> or <strong>orders@littlelemon.com</strong></p>
          <p>Reference Order #{orderNumber} when calling</p>
        </div>

        <div className="order-timeline">
          <h3>What's Next?</h3>
          <div className="timeline">
            <div className="timeline-item completed">
              <div className="timeline-icon">✓</div>
              <div className="timeline-content">
                <h4>Order Received</h4>
                <p>We've received your order and payment</p>
              </div>
            </div>
            <div className="timeline-item active">
              <div className="timeline-icon">👨‍🍳</div>
              <div className="timeline-content">
                <h4>Preparing Your Order</h4>
                <p>Our chefs are preparing your delicious meal</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon">
                {details.orderType === 'delivery' ? '🚚' : '📦'}
              </div>
              <div className="timeline-content">
                <h4>{details.orderType === 'delivery' ? 'Out for Delivery' : 'Ready for Pickup'}</h4>
                <p>
                  {details.orderType === 'delivery' 
                    ? 'Your order will be delivered to your address' 
                    : 'Your order will be ready for pickup'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
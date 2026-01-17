import React, { useState } from 'react';
import Card from './Cards';
import OrderConfirmation from './OrderConfirmation';
import { 
  FaTruck, 
  FaStore, 
  FaShoppingCart, 
  FaPlus, 
  FaMinus, 
  FaTrash,
  FaArrowLeft,
  FaCreditCard,
  FaCheckCircle,
  FaUtensils,
  FaClipboardList
} from 'react-icons/fa';

const OrderOnline = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCheckout, setShowCheckout] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    orderType: 'delivery',
    specialInstructions: ''
  });

  const menuItems = [
    {
      id: 1,
      image: "/src/icons_assets/greek salad.jpg",
      title: "Greek Salad",
      price: 12.99,
      category: "Salads",
      text: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
      ingredients: ["Lettuce", "Peppers", "Olives", "Feta Cheese", "Croutons"]
    },
    {
      id: 2,
      image: "/src/icons_assets/bruchetta.svg",
      title: "Bruchetta",
      price: 5.99,
      category: "Appetizers",
      text: "Our Bruchetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
      ingredients: ["Grilled Bread", "Garlic", "Olive Oil", "Tomatoes"]
    },
    {
      id: 3,
      image: "/src/icons_assets/lemon dessert.jpg",
      title: "Lemon Dessert",
      price: 5.00,
      category: "Desserts",
      text: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
      ingredients: ["Lemon", "Sugar", "Cream", "Vanilla"]
    },
    {
      id: 4,
      image: "/src/icons_assets/restauranfood.jpg",
      title: "Mediterranean Pasta",
      price: 16.99,
      category: "Main Courses",
      text: "Fresh pasta with Mediterranean herbs, olive oil, and seasonal vegetables, topped with authentic feta cheese.",
      ingredients: ["Pasta", "Herbs", "Olive Oil", "Vegetables", "Feta"]
    },
    {
      id: 5,
      image: "/src/icons_assets/restaurant.jpg",
      title: "Grilled Fish",
      price: 22.99,
      category: "Main Courses",
      text: "Fresh catch of the day, grilled to perfection with lemon, herbs, and served with seasonal vegetables.",
      ingredients: ["Fresh Fish", "Lemon", "Herbs", "Vegetables"]
    },
    {
      id: 6,
      image: "/src/icons_assets/restauranfood.jpg",
      title: "Lamb Souvlaki",
      price: 18.99,
      category: "Main Courses",
      text: "Tender lamb marinated in Mediterranean spices, grilled and served with pita bread and tzatziki sauce.",
      ingredients: ["Lamb", "Spices", "Pita Bread", "Tzatziki"]
    },
    {
      id: 7,
      image: "/src/icons_assets/greek salad.jpg",
      title: "Caesar Salad",
      price: 10.99,
      category: "Salads",
      text: "Classic Caesar salad with romaine lettuce, parmesan cheese, croutons, and our signature Caesar dressing.",
      ingredients: ["Romaine", "Parmesan", "Croutons", "Caesar Dressing"]
    },
    {
      id: 8,
      image: "/src/icons_assets/lemon dessert.jpg",
      title: "Baklava",
      price: 6.50,
      category: "Desserts",
      text: "Traditional Greek pastry with layers of phyllo, nuts, and honey syrup.",
      ingredients: ["Phyllo", "Nuts", "Honey", "Cinnamon"]
    }
  ];

  const categories = ['All', 'Appetizers', 'Salads', 'Main Courses', 'Desserts'];

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    setTotal(total + item.price);
  };

  const removeFromCart = (itemId) => {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
      if (item.quantity > 1) {
        setCart(cart.map(cartItem => 
          cartItem.id === itemId 
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        ));
      } else {
        setCart(cart.filter(cartItem => cartItem.id !== itemId));
      }
      setTotal(total - item.price);
    }
  };

  const clearCart = () => {
    setCart([]);
    setTotal(0);
  };

  const handleOrderDetailsChange = (e) => {
    setOrderDetails({
      ...orderDetails,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    const deliveryFee = orderDetails.orderType === 'delivery' ? 3.99 : 0;
    const tax = total * 0.08;
    const finalTotal = total + deliveryFee + tax;
    
    // Create order confirmation
    const confirmation = {
      orderNumber: Math.floor(Math.random() * 10000) + 1000,
      items: [...cart],
      subtotal: total,
      deliveryFee: deliveryFee,
      tax: tax,
      total: finalTotal,
      details: {...orderDetails},
      estimatedTime: orderDetails.orderType === 'delivery' ? '45-60 minutes' : '15-20 minutes',
      orderDate: new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    
    setOrderConfirmation(confirmation);
    setShowConfirmation(true);
    
    // Reset cart and forms
    clearCart();
    setShowCheckout(false);
    setOrderDetails({
      name: '',
      email: '',
      phone: '',
      address: '',
      orderType: 'delivery',
      specialInstructions: ''
    });
  };

  const startNewOrder = () => {
    setShowConfirmation(false);
    setOrderConfirmation(null);
    setSelectedCategory('All');
  };

  const deliveryFee = orderDetails.orderType === 'delivery' ? 3.99 : 0;
  const tax = total * 0.08; // 8% tax
  const finalTotal = total + deliveryFee + tax;

  // Order Confirmation Screen
  if (showConfirmation && orderConfirmation) {
    return (
      <section className="order-confirmation-page">
        <div className="confirmation-container">
          <div className="confirmation-header">
            <div className="success-icon"><FaCheckCircle /></div>
            <h1>Order Confirmed!</h1>
            <p>Thank you for your order. We're preparing your delicious meal!</p>
          </div>
          
          <div className="confirmation-content">
            <div className="order-details-card">
              <div className="order-info">
                <h2>Order #{orderConfirmation.orderNumber}</h2>
                <div className="order-meta">
                  <p><strong>Order Date:</strong> {orderConfirmation.orderDate}</p>
                  <p><strong>Order Type:</strong> {orderConfirmation.details.orderType === 'delivery' ? 'Delivery' : 'Pickup'}</p>
                  <p><strong>Estimated Time:</strong> {orderConfirmation.estimatedTime}</p>
                </div>
              </div>
              
              <div className="customer-info">
                <h3>Customer Information</h3>
                <p><strong>Name:</strong> {orderConfirmation.details.name}</p>
                <p><strong>Phone:</strong> {orderConfirmation.details.phone}</p>
                <p><strong>Email:</strong> {orderConfirmation.details.email}</p>
                {orderConfirmation.details.orderType === 'delivery' && (
                  <p><strong>Address:</strong> {orderConfirmation.details.address}</p>
                )}
                {orderConfirmation.details.specialInstructions && (
                  <p><strong>Special Instructions:</strong> {orderConfirmation.details.specialInstructions}</p>
                )}
              </div>
            </div>
            
            <div className="order-summary-card">
              <h3>Order Summary</h3>
              <div className="confirmation-items">
                {orderConfirmation.items.map((item) => (
                  <div key={item.id} className="confirmation-item">
                    <div className="item-details">
                      <span className="item-name">{item.title}</span>
                      <span className="item-quantity">x{item.quantity}</span>
                    </div>
                    <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="confirmation-totals">
                <div className="total-line">
                  <span>Subtotal:</span>
                  <span>${orderConfirmation.subtotal.toFixed(2)}</span>
                </div>
                {orderConfirmation.deliveryFee > 0 && (
                  <div className="total-line">
                    <span>Delivery Fee:</span>
                    <span>${orderConfirmation.deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="total-line">
                  <span>Tax:</span>
                  <span>${orderConfirmation.tax.toFixed(2)}</span>
                </div>
                <div className="total-line final-total">
                  <span>Total:</span>
                  <span>${orderConfirmation.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="confirmation-actions">
            <div className="status-updates">
              <h3>What's Next?</h3>
              <div className="status-timeline">
                <div className="status-step active">
                  <div className="step-icon"><FaCheckCircle /></div>
                  <div className="step-content">
                    <h4>Order Confirmed</h4>
                    <p>We've received your order and payment</p>
                  </div>
                </div>
                <div className="status-step">
                  <div className="step-icon"><FaUtensils /></div>
                  <div className="step-content">
                    <h4>Preparing Your Order</h4>
                    <p>Our chefs are preparing your delicious meal</p>
                  </div>
                </div>
                <div className="status-step">
                  <div className="step-icon">
                    {orderConfirmation.details.orderType === 'delivery' ? <FaTruck /> : <FaStore />}
                  </div>
                  <div className="step-content">
                    <h4>{orderConfirmation.details.orderType === 'delivery' ? 'Out for Delivery' : 'Ready for Pickup'}</h4>
                    <p>
                      {orderConfirmation.details.orderType === 'delivery' 
                        ? 'Your order is on its way to you' 
                        : 'Your order is ready for pickup'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="action-buttons">
              <button className="new-order-btn" onClick={startNewOrder}>
                <FaClipboardList /> Place Another Order
              </button>
              <button className="track-order-btn">
                <FaTruck /> Track Your Order
              </button>
            </div>
          </div>
          
          <div className="contact-info">
            <p>Questions about your order? Call us at <strong>(555) 123-4567</strong></p>
            <p>or email us at <strong>orders@littlelemon.com</strong></p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="order-online-page">
      <div className="order-container">
        <div className="order-header">
          <h1>Order Online</h1>
          <p>Order your favorite dishes for pickup or delivery</p>
          
          <div className="order-type-selector">
            <button 
              className={`order-type-btn ${orderDetails.orderType === 'delivery' ? 'active' : ''}`}
              onClick={() => setOrderDetails({...orderDetails, orderType: 'delivery'})}
            >
              <FaTruck /> Delivery
              {orderDetails.orderType === 'delivery' && <span className="type-info">+$3.99 fee</span>}
            </button>
            <button 
              className={`order-type-btn ${orderDetails.orderType === 'pickup' ? 'active' : ''}`}
              onClick={() => setOrderDetails({...orderDetails, orderType: 'pickup'})}
            >
              <FaStore /> Pickup
              {orderDetails.orderType === 'pickup' && <span className="type-info">No delivery fee</span>}
            </button>
          </div>
          
          {orderDetails.orderType === 'pickup' && (
            <div className="pickup-info">
              <p><strong>Pickup Location:</strong> 123 Main Street, Chicago, IL</p>
              <p><strong>Pickup Hours:</strong> Mon-Sun 11:00 AM - 10:00 PM</p>
              <p><strong>Estimated Time:</strong> 15-20 minutes</p>
            </div>
          )}
          
          {orderDetails.orderType === 'delivery' && (
            <div className="delivery-info">
              <p><strong>Delivery Area:</strong> Within 5 miles of restaurant</p>
              <p><strong>Delivery Fee:</strong> $3.99</p>
              <p><strong>Estimated Time:</strong> 45-60 minutes</p>
            </div>
          )}
        </div>
        
        {!showCheckout ? (
          <div className="order-content">
            <div className="menu-section">
              <div className="category-filter">
                <h2>Menu Categories</h2>
                <div className="category-buttons">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="order-grid">
                {filteredItems.map((item) => (
                  <div key={item.id} className="order-card">
                    <div className="order-card-image">
                      <img src={item.image} alt={item.title} />
                      <div className="category-badge">{item.category}</div>
                    </div>
                    <div className="order-card-content">
                      <h3>{item.title}</h3>
                      <p className="item-description">{item.text}</p>
                      <div className="ingredients">
                        <strong>Ingredients:</strong> {item.ingredients.join(', ')}
                      </div>
                      <div className="order-card-footer">
                        <span className="price">${item.price.toFixed(2)}</span>
                        <button 
                          className="add-to-cart-btn"
                          onClick={() => addToCart(item)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cart-section">
              <div className="cart-header">
                <h2>Your Order</h2>
                {cart.length > 0 && (
                  <button className="clear-cart-btn" onClick={clearCart}>
                    <FaTrash /> Clear Cart
                  </button>
                )}
              </div>
              
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p>Your cart is empty</p>
                  <p className="empty-cart-subtitle">Add some delicious items to get started!</p>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div className="cart-item-info">
                          <span className="item-name">{item.title}</span>
                          <span className="item-price">${item.price.toFixed(2)} each</span>
                        </div>
                        <div className="item-controls">
                          <button onClick={() => removeFromCart(item.id)}><FaMinus /></button>
                          <span className="quantity">{item.quantity}</span>
                          <button onClick={() => addToCart(item)}><FaPlus /></button>
                        </div>
                        <span className="item-total">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="cart-summary">
                    <div className="summary-line">
                      <span>Subtotal:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    {orderDetails.orderType === 'delivery' && (
                      <div className="summary-line">
                        <span>Delivery Fee:</span>
                        <span>${deliveryFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="summary-line">
                      <span>Tax (8%):</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="summary-line total-line">
                      <span>Total:</span>
                      <span>${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button 
                    className="checkout-btn"
                    onClick={() => setShowCheckout(true)}
                  >
                    <FaShoppingCart /> Proceed to Checkout ({cart.length} items)
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="checkout-section">
            <div className="checkout-header">
              <button 
                className="back-btn"
                onClick={() => setShowCheckout(false)}
              >
                <FaArrowLeft /> Back to Menu
              </button>
              <h2>Checkout</h2>
            </div>
            
            <div className="checkout-content">
              <form className="checkout-form" onSubmit={handleCheckout}>
                <div className="form-section">
                  <h3>Contact Information</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={orderDetails.name}
                        onChange={handleOrderDetailsChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={orderDetails.phone}
                        onChange={handleOrderDetailsChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={orderDetails.email}
                      onChange={handleOrderDetailsChange}
                      required
                    />
                  </div>
                </div>
                
                {orderDetails.orderType === 'delivery' && (
                  <div className="form-section">
                    <h3>Delivery Address</h3>
                    <div className="form-group">
                      <label htmlFor="address">Full Address</label>
                      <textarea
                        id="address"
                        name="address"
                        value={orderDetails.address}
                        onChange={handleOrderDetailsChange}
                        rows="3"
                        placeholder="Street address, city, state, zip code"
                        required
                      />
                    </div>
                  </div>
                )}
                
                <div className="form-section">
                  <h3>Special Instructions</h3>
                  <div className="form-group">
                    <textarea
                      id="specialInstructions"
                      name="specialInstructions"
                      value={orderDetails.specialInstructions}
                      onChange={handleOrderDetailsChange}
                      rows="3"
                      placeholder="Any special requests or dietary restrictions..."
                    />
                  </div>
                </div>
                
                <button type="submit" className="place-order-btn">
                  <FaCreditCard /> Place Order - ${finalTotal.toFixed(2)}
                </button>
              </form>
              
              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="summary-items">
                  {cart.map((item) => (
                    <div key={item.id} className="summary-item">
                      <span>{item.title} x{item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="summary-totals">
                  <div className="summary-line">
                    <span>Subtotal:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  {orderDetails.orderType === 'delivery' && (
                    <div className="summary-line">
                      <span>Delivery Fee:</span>
                      <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="summary-line">
                    <span>Tax:</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="summary-line total-line">
                    <span>Total:</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="order-type-info">
                  <p><strong>Order Type:</strong> {orderDetails.orderType === 'delivery' ? 'Delivery' : 'Pickup'}</p>
                  <p><strong>Estimated Time:</strong> {orderDetails.orderType === 'delivery' ? '45-60 minutes' : '15-20 minutes'}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default OrderOnline;
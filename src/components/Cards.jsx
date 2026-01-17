import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

export default function Card({ image, title, text }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{text}</p>
        <Link to="/order-online" className="card-order-btn">
          <FaShoppingCart /> Order a delivery
        </Link>
      </div>
    </div>
  );
}

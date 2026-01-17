import Card from "./Cards";
import { Link } from 'react-router-dom';
import { FaUtensils } from 'react-icons/fa';

export default function Main() {
  return (
    <section className="main">
      <div className="main-header">
        <h2>This weeks specials!</h2> 
        <Link to="/menu" className="online-menu-btn">
          <FaUtensils /> Online Menu
        </Link>
      </div>
      <div className="card-grid">
        <Card
          image="/src/icons_assets/greek salad.jpg"
          title="Greek Salad"
          text="The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons. Fresh and healthy choice."
        />
        
        <Card 
          image="/src/icons_assets/bruchetta.svg"
          title="Bruchetta"
          text="Our Bruchetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil. Served with fresh tomatoes and basil for an authentic Mediterranean experience."
        />

        <Card 
          image="/src/icons_assets/lemon dessert.jpg"
          title="Lemon Dessert"
          text="This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined. A perfect sweet ending to your meal."
        />
      </div>
    </section>
  );
}

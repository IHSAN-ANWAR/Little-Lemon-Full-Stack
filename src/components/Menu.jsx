import React, { useState } from 'react';
import Card from './Cards';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Items');

  const menuItems = [
    {
      image: "/src/icons_assets/greek salad.jpg",
      title: "Greek Salad",
      price: "$12.99",
      category: "Appetizers",
      text: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons."
    },
    {
      image: "/src/icons_assets/bruchetta.svg",
      title: "Bruchetta",
      price: "$5.99",
      category: "Appetizers",
      text: "Our Bruchetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil."
    },
    {
      image: "/src/icons_assets/lemon dessert.jpg",
      title: "Lemon Dessert",
      price: "$5.00",
      category: "Desserts",
      text: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined."
    },
    {
      image: "/src/icons_assets/restauranfood.jpg",
      title: "Mediterranean Pasta",
      price: "$16.99",
      category: "Main Courses",
      text: "Fresh pasta with Mediterranean herbs, olive oil, and seasonal vegetables, topped with authentic feta cheese."
    },
    {
      image: "/src/icons_assets/restaurant.jpg",
      title: "Grilled Fish",
      price: "$22.99",
      category: "Main Courses",
      text: "Fresh catch of the day, grilled to perfection with lemon, herbs, and served with seasonal vegetables."
    },
    {
      image: "/src/icons_assets/restauranfood.jpg",
      title: "Lamb Souvlaki",
      price: "$18.99",
      category: "Main Courses",
      text: "Tender lamb marinated in Mediterranean spices, grilled and served with pita bread and tzatziki sauce."
    }
  ];

  const categories = ['All Items', 'Appetizers', 'Main Courses', 'Desserts'];

  const filteredItems = selectedCategory === 'All Items' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <section className="menu-page">
      <div className="menu-header">
        <h1>Our Menu</h1>
        <p>Discover our authentic Mediterranean dishes made with the finest ingredients</p>
      </div>
      <div className="menu-categories">
        <div className="category-tabs">
          {categories.map((category) => (
            <button 
              key={category}
              className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="menu-grid">
        {filteredItems.map((item, index) => (
          <div key={index} className="menu-card">
            <Card 
              image={item.image}
              title={item.title}
              text={item.text}
            />
            <div className="menu-price">{item.price}</div>
          </div>
        ))}
      </div>
      {filteredItems.length === 0 && (
        <div className="no-items">
          <p>No items found in this category.</p>
        </div>
      )}
    </section>
  );
};

export default Menu;
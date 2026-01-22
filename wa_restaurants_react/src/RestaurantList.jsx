import React, { useEffect, useState } from 'react';
import RestaurantCard from './RestaurantCard';
import './RestaurantList.css';

function RestaurantList() {
  // Tallennetaan backendista haetut ravintolat
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    // Haetaan ravintolat FastAPI-taustapalvelusta
    fetch("http://localhost:8000/api/restaurants/ratings")
      .then((response) => response.json())
      .then((data) => {
        // Muokataan backendin data UI:lle sopivaan muotoon
        const mapped = data.map((r) => ({
          id: r.id,
          imageUrl: '/images/cheese_burger.jpg',
          name: r.name,
          averageRating: r.rating,
          reviewCount: r.review_count,
          cuisine: r.cuisine,
          priceRange: r.price_range,
          address: r.address,
        }));

        setRestaurants(mapped);
      })
      .catch((error) => console.error("Virhe tietojen haussa:", error));
  }, []);

  return (
    <div className="restaurant-list-container">
      <div className="side-panel">
        <h3>Actions</h3>
        <button onClick={() => {}}>Add Rating</button>
      </div>

      <div className="restaurant-list">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}

export default RestaurantList;

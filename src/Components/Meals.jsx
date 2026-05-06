import React, { useEffect, useState } from "react";
import "./Meals.css";

const Meals = () => {
  const [item, setItem] = useState([]);
  
  useEffect(() => {
    fetch("https://api.freeapi.app/api/v1/public/meals")
      .then((res) => res.json())
      .then((data) => setItem(data.data.data));
  }, []);

  return (
    <div className="meals-container">
      {item.map((item, index) => (
        <div className="meal-card" key={index}>
          <div className="meal-image-wrapper">
             <img className="meal-image" src={item.strMealThumb} alt={item.strMeal} />
             <div className="meal-category-badge">{item.strCategory}</div>
          </div>
          
          <div className="meal-details">
            <h2 className="meal-title">{item.strMeal}</h2>
            <p className="meal-area">📍 {item.strArea} Culinary</p>
            
            <div className="meal-ingredients">
              <strong>Ingredients:</strong>
              <p>
                {[
                  item.strIngredient1, 
                  item.strIngredient2, 
                  item.strIngredient3, 
                  item.strIngredient4, 
                  item.strIngredient5
                ].filter(Boolean).join(', ')}
              </p>
            </div>
            
            {item.strTags && (
              <div className="meal-tags">
                {item.strTags.split(',').map((tag, i) => (
                  <span key={i} className="meal-tag">{tag.trim()}</span>
                ))}
              </div>
            )}

            <div className="meal-actions">
              <a href={item.strYoutube} target="_blank" rel="noopener noreferrer" className="meal-youtube-btn">
                ▶ Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Meals;

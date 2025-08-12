import React from 'react';
import './ExploreCreation.css';
import { creation_list } from '../../assets/assets';

const ExploreCreation = ({ category, setCategory }) => {  // ✅ Fix: Destructure props properly
  return (
    <div className='explore-creation' id='explore-creation'>
      <h1>Explore Our Creations</h1>
      <p className='explore-creation-text'>
        Trija Art brings you a stunning collection of handcrafted jewelry and home decor,
        including exquisite necklaces, elegant earrings, artistic Diya's, and beautifully designed keychains.
      </p>

      <div className='explore-creation-list'>
        {creation_list.map((creation, index) => (
          <div 
            key={index} 
            className="explore-creation-list-item"
            onClick={() => setCategory(prev => prev === creation.creation_name ? "All" : creation.creation_name)}
          >
            <img 
              className={category === creation.creation_name ? "active" : ""} 
              src={creation.creation_image} 
              alt={creation.creation_name} 
            />
            <p>{creation.creation_name}</p>
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
}

export default ExploreCreation;

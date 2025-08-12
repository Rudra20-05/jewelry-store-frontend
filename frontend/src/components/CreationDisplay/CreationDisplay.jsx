import React, { useContext } from 'react';
import './CreationDisplay.css';
import { StoreContext } from '../../context/StoreContext';
import CreationItem from '../CreationItem/CreationItem';

const CreationDisplay = ({ category }) => {
  const { creation_products } = useContext(StoreContext);

  return (
    <div className='creation-display' id='creation-display'>
      <h2>Top Artifacts Made By Us</h2>
      <div className="creation-display-list">
        {creation_products
          .filter(creation => category === "All" || category === creation.category)
          .map((creation, index) => (
            <CreationItem
              key={index}
              id={creation.id}
              name={creation.name}
              description={creation.description}
              price={creation.price}
              image={creation.image}
            />
        ))}
      </div>
    </div>
  );
};

export default CreationDisplay;

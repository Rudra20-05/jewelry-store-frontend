import React, { useState } from 'react'; // ✅ Added useState import
import './Home.css';
import Header from '../../components/Navbar/Header/Header';
import ExploreCreation from '../../components/ExploreCreations/ExploreCreation'; // ✅ Corrected import statement
import CreationDisplay from '../../components/CreationDisplay/CreationDisplay';
import AppDownload from '../../components/AppDownload/AppDownload';

const Home = () => {
  const [category, setCategory] = useState('All'); // ✅ Corrected state declaration

  return (
    <div>
        <Header />
        <ExploreCreation category={category} setCategory={setCategory} />  
         <CreationDisplay category={category} />  
         <AppDownload/>
    </div>
  );
}

export default Home;

import React from 'react';
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import StoreContextProvider from './context/StoreContext';
import Footer from './components/Footer/Footer'; // ✅ Import Footer component
import LoginPopup from './components/LoginPopup/LoginPopup'; // ✅ Import LoginPopup component

function App() {

  const[showLogin,setShowLogin] = React.useState(false);
  return (
    <StoreContextProvider>
      {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:< ></>}
      <div className="App">
        <Navbar setShowLogin={setShowLogin}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
        <Footer /> {/* ✅ Proper Footer usage */}
      </div>
    </StoreContextProvider>
  );
}

export default App;

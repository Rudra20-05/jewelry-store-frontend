import { createContext, useEffect, useState } from 'react'; // ✅ useState is important
import { creation_products } from '../assets/assets';

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {  
    const [cartItems,setCartItems] = useState({});

    const addToCart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        }
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => {
            if (prev[itemId] === 1) {
                const updatedCart = { ...prev };
                delete updatedCart[itemId];
                return updatedCart;
            } else {
                return { ...prev, [itemId]: prev[itemId] - 1 };
            }
        });
    };

    const getTotalCartAmount= () => {
        let totalAmount =0;
        for(const item in cartItems)
        {
            if(cartItems[item]>0) {
                let itemInfo = creation_products.find((product) => product.id === item);
                totalAmount += itemInfo.price * cartItems[item]; 
            }   
        }
        return totalAmount;
    }

    const contextValue = {
        creation_products,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>        
    );
};

export default StoreContextProvider;

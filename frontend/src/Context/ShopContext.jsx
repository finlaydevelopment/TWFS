import React, { createContext, useState} from "react";
import { useEffect } from "react";

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {

    const [all_product, setAll_product] = useState([]);
    // Initialize cartItems to an empty object
    const [cartItems, setCartItems] = useState({}); 
    
    useEffect(()=>{
        fetch('http://localhost:4000/allproducts')
        .then((response)=>response.json())
        .then((data)=>setAll_product(data))
        
        if (localStorage.getItem('auth-token')) {
            fetch('http://localhost:4000/getcart',{
                method: 'POST',
                headers:{
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json'
                },
                body:"",
            }).then((response)=>response.json())
            .then((data)=>setCartItems(data));
        }
    },[])

    // Modify addToCart to accept new parameters: totalBoxes, totalArea, and totalCost
    const addToCart = (itemId, totalBoxes, totalArea, totalCost) => {
        setCartItems((prevCartItems) => {
          const newItem = prevCartItems[itemId]
            ? {
                ...prevCartItems[itemId],
                count: prevCartItems[itemId].count + 1,
                totalBoxes: prevCartItems[itemId].totalBoxes + totalBoxes,
                totalArea: parseFloat(prevCartItems[itemId].totalArea) + parseFloat(totalArea),
                totalCost: parseFloat(prevCartItems[itemId].totalCost) + parseFloat(totalCost),
              }
            : {
                count: 1,
                totalBoxes,
                totalArea,
                totalCost
              };
      
          if (localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/addtocart', {
              method: 'POST',
              headers:{
                Accept:'application/json',
                'auth-token':`${localStorage.getItem('auth-token')}`,
                'Content-Type':'application/json',
              },
              body: JSON.stringify({itemId, totalBoxes, totalArea, totalCost}),
            })   
            .then((response)=>response.json())
            .then((data)=>console.log(data));            
          }
      
          return { ...prevCartItems, [itemId]: newItem };
        });
      };
      

      const removeFromCart = (itemId) => {
        setCartItems((prev) => {
            const existingItem = prev[itemId];
            
            let updatedCart = { ...prev };
            if (existingItem && existingItem.count > 1) {
                // Decrease count but keep item if count is greater than 1
                updatedCart[itemId] = {
                    ...existingItem,
                    count: existingItem.count - 1,
                    // Optionally adjust totalBoxes, totalArea, and totalCost as needed
                };
            } else {
                // Remove the item completely if count would go to 0
                delete updatedCart[itemId];
            }
    
            // Moving the fetch block outside of the return structure so it can execute
            if (localStorage.getItem('auth-token') && existingItem) {
                fetch('http://localhost:4000/removefromcart', {
                    method: 'POST',
                    headers:{
                        Accept: 'application/form-data',
                        'auth-token': `${localStorage.getItem('auth-token')}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ "itemId": itemId }),
                })
                .then((response) => response.json())
                .then((data) => console.log(data))
                .catch((error) => console.error('Error:', error));
            }
    
            return updatedCart;
        });
    };

    const getTotalCartItems = () => {
        let totalItems = 0;
        for (const key in cartItems) {
            if (cartItems.hasOwnProperty(key)) {
                totalItems += cartItems[key].count; // summing the count property of each item
            }
        }
        return totalItems;
    }

    const contextValue = {
        getTotalCartItems,
        all_product,
        cartItems,
        addToCart,
        removeFromCart,
    };
    
    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
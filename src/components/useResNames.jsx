import { useEffect, useState } from "react";


const useResNames = () => {
   const [products, setProducts] = useState([]);
     const [filteredProducts, setFilteredProducts] = useState([]);
     
    useEffect(() => {
       const fetchProducts = async () => {
         try {
           const response = await fetch(process.env.REACT_APP_SWIGGY_API_URL);
         
           const data = await response.json();
             console.log(data,'fetch')
           setProducts(
             data?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
               ?.restaurants
           );
           setFilteredProducts(
             data?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
               ?.restaurants
           );
         } catch (error) {
           console.error("Error fetching products:", error);
         }
       };
   
       fetchProducts();
     }, []);
   
return { products, filteredProducts, setFilteredProducts };

}

export default useResNames
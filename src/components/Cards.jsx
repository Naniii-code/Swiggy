import { useState } from "react";
import { Link } from "react-router-dom";
import useResNames from "./useResNames";
import Button from "./Button";
import Input from "./Input";
import { styled, Typography } from "@mui/material";

const MUITypography = styled(Typography)({
  display: "-webkit-box",
  WebkitLineClamp: 1,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
  textOverflow: "ellipsis",
  width: "220px",
});

const Cards = () => {
  const { products, filteredProducts, setFilteredProducts } = useResNames();
  // const [products, setProducts] = useState([]);
  // const [filteredProducts, setFilteredProducts] = useState([]);
  const [productName, setProductName] = useState("");

  // useEffect(() => {
  //   const fetchProducts = async () => {
  //     try {
  //       const response = await fetch(process.env.REACT_APP_SWIGGY_API_URL);
  //       const data = await response.json();
  //       console.log(data,'data')
  //       setProducts(
  //         data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
  //           ?.restaurants
  //       );
  //       setFilteredProducts(
  //         data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
  //           ?.restaurants
  //       );
  //       // console.log(
  //       //   data?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
  //       //     ?.restaurants
  //       // );

  //       // console.log(data);
  //     } catch (error) {
  //       console.error("Error fetching products:", error);
  //     }
  //   };

  //   fetchProducts();
  // }, []);

  const handleChange = (e) => {
    setProductName(e.target.value);
    if (e.target.value.trim() === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((product) =>
        product.info.name.toLowerCase().includes(e.target.value.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  const handleClick = () => {
    const filtered = products.filter((product) =>
      product.info.name.toLowerCase().includes(productName.toLowerCase())
    );

    setFilteredProducts(filtered);
  };

  return (
    <div className="cardsContainer">
      <div className="searchbar">
        <Input
          type="text"
          placeholder="Search"
          onChange={handleChange}
          value={productName}
          dd={"wswsd"}
        />

        <Button className="btn" onClick={handleClick} text={"search"} />
      </div>
      <div
        className="cards"
        style={{
          display: "flex",
          flexWrap: "wrap",
          margin: "5px",
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product.info.id}
            style={{
              border: "5px solid white",
              backgroundColor: "white",
              cursor:'pointer',
            }}
          >
            <Link to={`res/${product.info.id}`} style={{textDecoration:'none'}}>
              <img
                className="images"
                style={{
                  width: "230px",
                  height: "150px",
                  margin: "5px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: "10px",
                }}
                src={
                  process.env.REACT_APP_SWIGGY_IMG_URL +
                  product.info.cloudinaryImageId
                }
                alt={product.name}
                loading="lazy"
              />
            

            <MUITypography style={{ textAlign: "center", fontWeight: "bold" ,color:'black'}}>
              {product.info.name}
            </MUITypography>

            <MUITypography
              style={{ textAlign: "center", color: "gray", fontSize: "15px" }}
            >
              {product.info.locality}
            </MUITypography>
            <MUITypography style={{ textAlign: "center", color: "gray" }}>
              {product.info.areaName}
            </MUITypography>
            <MUITypography style={{ textAlign: "center", color: "gray" }}>
              ⭐{product.info.avgRating}
            </MUITypography>

            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;

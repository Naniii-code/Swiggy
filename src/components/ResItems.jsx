import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { RES_ITEMS_IMAGES } from "./utils/constants";
import useResNames from "./useResNames";
import TopButton from "./TopButton";
const ResItems = () => {
  const [resItems, setResItems] = useState([]);
  const { products } = useResNames();
  const { resId } = useParams();

  useEffect(() => {
    const fetchItems = async () => {
      try {
        // console.log(RES_ITEMS_IMAGES +resId);
        const response = await fetch(
          RES_ITEMS_IMAGES.RES_IMAGE_URL +
            resId +
            "&catalog_qa=undefined&submitAction=ENTER"
        );
        const data = await response.json();
        //  setResItems(data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]?.card?.card?.itemCards);
        const myData = data?.data?.cards.find((item) => item.groupedCard);

        console.log(myData, "myData");

        setResItems(myData);
        // console.log(data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[3]?.card?.card?.itemCards);
        //  console.log(data);
      } catch (error) {
        console.error("error" + error);
      }
    };
    fetchItems();
  }, [resId]);

  const findItemsData =
    resItems?.groupedCard?.cardGroupMap?.REGULAR?.cards?.find((item) =>
      Array.isArray(item?.card?.card?.itemCards)
    );
  console.log(findItemsData?.card?.card?.itemCards, "findItemsData");

  // console.log(process.env.REACT_APP_RESITEMS_IMAGES);

  const product = products.find((item) => item.info.id === resId);
  console.log(product, "product");
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      <h1>{product?.info?.name}</h1>
      <ul
        style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: 0 }}
      >
        {findItemsData?.card?.card?.itemCards.map((items) => (
          <li
            key={items.card.info.id}
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "180px",
              margin: "10px",
              textAlign: "center",
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <img
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "8px",
                objectFit: "cover",
              }}
              src={
                RES_ITEMS_IMAGES.RES_ITEMS_PICTURES + items.card.info.imageId
              }
              alt={items.card.info.name}
            />
            <p style={{ margin: "10px 0 5px", fontWeight: "bold" }}>
              {items.card.info.name}
            </p>
            <p style={{ color: "green" }}>
              Rs.{" "}
              {items.card.info.price / 100 ||
                items.card.info.defaultPrice / 100 ||
                items.card.info.finalPrice / 100}
            </p>
            <button
              style={{
                backgroundColor: "black",
                color: "white",
                borderRadius: "5px",
                width: "100px",
              }}
            >
              Add
            </button>
          </li>
        ))}
      </ul>
      <TopButton/>

    </div>
  );
};

export default ResItems;

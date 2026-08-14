import React from "react";
import { useContext } from "react";
import ItemContext from "../context/ItemContext";

const ItemCard = ({ item }) => {
  console.log(item.item);

  // item = item.item;
  const { setCart } = useContext(ItemContext);

  const clickhandle = (e) => {
    console.log("clicked");
    setCart([...cart, item]);
  };

  return (
    <div className="flex ">
      <p>
        <img src={item.media.images} alt="no image" />
      </p>
      <p>id :{item.id}</p>
      <p>{item.name}</p>
      <p>{item.brand.name}</p>
      <button onClick={clickhandle}>add to cart</button>
    </div>
  );
};

export default ItemCard;

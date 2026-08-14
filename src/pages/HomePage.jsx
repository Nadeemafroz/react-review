import React, { useState } from "react";
import data from "../mall_flash_sale_dataset.json";
import ItemCard from "../components/ItemCard";
const HomePage = () => {
  //console.log(data);

  const items = data.inventory;

  console.log(items[0]);

  return (
    <>
      {items.map((item) => {
        return <ItemCard item={item} setCart={setCart} cart={cart} />;
      })}
    </>
  );
};

export default HomePage;

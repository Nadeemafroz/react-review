import React, { useContext } from "react";
import ItemContext from "../context/ItemContext";
import ItemCard from "../components/ItemCard";

const CartPage = () => {
  const { cart } = useContext(ItemContext);

  return (
    <>
      {cart.map((item) => {
        return <ItemCard item={item} />;
      })}
    </>
  );
};

export default CartPage;

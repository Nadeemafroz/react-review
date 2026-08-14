import { useState } from "react";
import data from "./mall_flash_sale_dataset.json";

import Header from "./components/Header";
import HomePage from "./pages/HomePage";

import ItemContext from "./context/ItemContext";
import CartPage from "./pages/CartPage";

function App() {
  const [count, setCount] = useState(0);
  const [cart, setCart] = useState([]);

  const items = data.inventory;

  return (
    <>
      <itemsContext value={{ cart, setCart, items }}>
        <Header />
        <CartPage />
        <HomePage />
      </itemsContext>
    </>
  );
}

export default App;

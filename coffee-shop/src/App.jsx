
import { useRef, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Menu from "./components/Menu";
import OrderCart from "./components/OrderCart";
import MenuFilters from "./components/MenuFilters";
import DrinkCustomizer from "./components/DrinkCustomizer";
import OrderConfirmation from "./components/OrderConfirmation";
import Modal from "./components/Modal";

function App() {
  const [order, setOrder] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedDrink, setSelectedDrink] = useState(null);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // The button that opened the customizer, so focus can return to it.
  const customizerOpenerRef = useRef(null);

  // Add a drink to the order. Each customization is its own cart line,
  // identified by cartId (falls back to id for uncustomized drinks).
  function addToOrder(drink) {
    const cartId = drink.cartId ?? drink.id;

    setOrder((previousOrder) => {
      const existingDrink = previousOrder.find(
        (item) => item.cartId === cartId
      );

      if (existingDrink) {
        return previousOrder.map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousOrder,
        { ...drink, cartId, quantity: 1 }
      ];
    });
  }

  // Remove a drink completely
  function removeFromOrder(cartId) {
    setOrder((previousOrder) =>
      previousOrder.filter((item) => item.cartId !== cartId)
    );
  }

  // Change the quantity of a drink
  function updateQuantity(cartId, amount) {
    setOrder((previousOrder) =>
      previousOrder
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Empty the entire cart
  function clearOrder() {
    setOrder([]);
  }

  // Calculate total price
  const total = order.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Count all drinks, including quantities
  const itemCount = order.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Open the customizer for customizable drinks, otherwise add directly
  function handleSelectDrink(drink) {
    if (drink.customizable) {
      customizerOpenerRef.current = document.activeElement;
      setSelectedDrink(drink);
    } else {
      addToOrder(drink);
    }
  }

  function closeCustomizer() {
    setSelectedDrink(null);
    customizerOpenerRef.current?.focus();
    customizerOpenerRef.current = null;
  }

  // Place the order: keep a snapshot for the confirmation, then empty the cart
  function handleCheckout() {
    setConfirmedOrder({
      number: Math.floor(1000 + Math.random() * 9000),
      items: order,
      total,
      itemCount
    });
    clearOrder();
  }

  // How many of each drink (across all customizations) are in the cart
  const quantitiesById = order.reduce((counts, item) => {
    counts[item.id] = (counts[item.id] ?? 0) + item.quantity;
    return counts;
  }, {});

  return (
    <main className="app">
      <Header />

      <div className="shop-layout">
        <div>
          <MenuFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            category={category}
            onCategoryChange={setCategory}
          />

          <Menu
            searchTerm={searchTerm}
            category={category}
            quantitiesById={quantitiesById}
            onSelectDrink={handleSelectDrink}
          />
        </div>

        <OrderCart
          order={order}
          total={total}
          itemCount={itemCount}
          removeFromOrder={removeFromOrder}
          updateQuantity={updateQuantity}
          clearOrder={clearOrder}
          onCheckout={handleCheckout}
        />
      </div>

      {selectedDrink && (
        <Modal onClose={closeCustomizer}>
          <DrinkCustomizer
            key={selectedDrink.id}
            drink={selectedDrink}
            onAdd={addToOrder}
            onClose={closeCustomizer}
          />
        </Modal>
      )}

      {confirmedOrder && (
        <Modal onClose={() => setConfirmedOrder(null)}>
          <OrderConfirmation
            order={confirmedOrder}
            onClose={() => setConfirmedOrder(null)}
          />
        </Modal>
      )}
    </main>
  );
}

export default App;

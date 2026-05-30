import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import BookList from "./components/BookList";
import Cart from "./components/Cart";
import { books } from "./booksData";

function App() {
  // Корзина: объект { id: { book, quantity } }
  const [cart, setCart] = useState({});

  // Добавление книги в корзину (увеличивает количество)
  const addToCart = (book) => {
    setCart((prevCart) => {
      const existing = prevCart[book.id];
      if (existing) {
        return {
          ...prevCart,
          [book.id]: { ...existing, quantity: existing.quantity + 1 },
        };
      } else {
        return {
          ...prevCart,
          [book.id]: { book, quantity: 1 },
        };
      }
    });
  };

  // Удаление книги из корзины (полностью)
  const removeFromCart = (bookId) => {
    setCart((prevCart) => {
      const newCart = { ...prevCart };
      delete newCart[bookId];
      return newCart;
    });
  };

  // Изменение количества конкретной книги
  const updateQuantity = (bookId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(bookId);
    } else {
      setCart((prevCart) => ({
        ...prevCart,
        [bookId]: { ...prevCart[bookId], quantity: newQuantity },
      }));
    }
  };

  // Общее количество книг в корзине (сумма quantity)
  const totalItems = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <Header totalItems={totalItems} />
      <Routes>
        <Route path="/" element={<BookList books={books} addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={Object.values(cart)}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
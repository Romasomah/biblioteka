function Cart({ cartItems, updateQuantity, removeFromCart }) {
  if (cartItems.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Корзина пуста</h2>
      </div>
    );
  }

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Ваша корзина</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {cartItems.map(({ book, quantity }) => (
          <div key={book.id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "5px" }}>
            <div>
              <strong>{book.title}</strong> — {book.author} — {book.price} ₽
            </div>
            <div style={{ marginTop: "5px" }}>
              Количество:
              <button onClick={() => updateQuantity(book.id, quantity - 1)}>-</button>
              <span style={{ margin: "0 8px" }}>{quantity}</span>
              <button onClick={() => updateQuantity(book.id, quantity + 1)}>+</button>
              <button onClick={() => removeFromCart(book.id)} style={{ marginLeft: "15px" }}>
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
      <h3 style={{ marginTop: "20px" }}>Общая сумма: {totalPrice} ₽</h3>
    </div>
  );
}

export default Cart;
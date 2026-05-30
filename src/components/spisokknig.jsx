function BookList({ books, addToCart }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Список книг</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {books.map((book) => (
          <div key={book.id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "5px" }}>
            <strong>{book.title}</strong> — {book.author} — {book.price} ₽
            <button onClick={() => addToCart(book)} style={{ marginLeft: "10px" }}>
              Добавить в корзину
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookList;
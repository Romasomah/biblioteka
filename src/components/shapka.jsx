import { Link } from "react-router-dom";

function Header({ totalItems }) {
  return (
    <header style={{ display: "flex", gap: "20px", padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/">Каталог книг</Link>
      <Link to="/cart">Корзина ({totalItems})</Link>
    </header>
  );
}

export default Header;
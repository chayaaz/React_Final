import { NavLink } from "react-router-dom";

export default function Navbar() {
  const cls = ({ isActive }) => "navlink" + (isActive ? " active" : "");

  return (
    <div className="navbar">
      <NavLink className={cls} to="/">Home</NavLink>
      <span className="sep">|</span>
      <NavLink className={cls} to="/favs">Favorites</NavLink>
    </div>
  );
}

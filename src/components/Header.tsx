import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <header>
      <NavLink to="/">#VANLIFE</NavLink>
      <nav>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active-link" : undefined)}
        >
          About
        </NavLink>
        <NavLink
          to="/vans"
          className={({ isActive }) => (isActive ? "active-link" : undefined)}
        >
          Vans
        </NavLink>
        <NavLink
          to="/host"
          className={({ isActive }) => (isActive ? "active-link" : undefined)}
        >
          Host
        </NavLink>
      </nav>
    </header>
  );
};

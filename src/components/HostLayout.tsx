import { NavLink, Outlet } from "react-router-dom";

export const HostLayout = () => {
  const style = {
    fontWeight: "bold",
    textDecoration: "underline",
    color: "#161616",
  };

  return (
    <>
      <nav className="host-nav">
        <NavLink
          to="/host"
          end
          style={({ isActive }) => (isActive ? style : undefined)}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/host/income"
          style={({ isActive }) => (isActive ? style : undefined)}
        >
          Income
        </NavLink>
        <NavLink
          to="/host/review"
          style={({ isActive }) => (isActive ? style : undefined)}
        >
          Review
        </NavLink>
        <NavLink
          to="/host/vans"
          style={({ isActive }) => (isActive ? style : undefined)}
        >
          Vans
        </NavLink>
      </nav>
      <Outlet />
    </>
  );
};

import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/bugs", label: "Bugs" },
  { to: "/create-bug", label: "Create Bug" },
  { to: "/projects", label: "Projects" },
  { to: "/change-password", label: "Change Password" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">Ciccado</div>
      <nav>
        <ul className="sidebar-nav">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;

import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/bugs", label: "Bugs", icon: "🐞" },
  { to: "/create-bug", label: "Create Bug", icon: "➕" },
  { to: "/projects", label: "Projects", icon: "📁" },
  { to: "/change-password", label: "Change Password", icon: "🔐" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">🐞 Ciccado</div>
      <nav>
        <ul className="sidebar-nav">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                <span>{link.icon}</span>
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

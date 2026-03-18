import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout, user } = useAuth();

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <h2>Ciccado</h2>
        <p>Bug Tracker</p>
      </div>
      <div className="topbar-actions">
        <span className="topbar-user">Welcome, {user?.name || "User"}</span>
        <button className="btn btn-outline" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;

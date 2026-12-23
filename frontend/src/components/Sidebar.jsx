import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        💧 RO Manager
      </div>

      <nav className="sidebar-menu">

        <NavLink to="/" className="menu-item">
          🏠 Dashboard
        </NavLink>

        <NavLink to="/customers" className="menu-item">
          👥 Customers
        </NavLink>

        <NavLink to="/routes" className="menu-item">
          📍 Routes
        </NavLink>

        <NavLink to="/services" className="menu-item">
          🔧 Services
        </NavLink>

        <NavLink to="/payments" className="menu-item">
          💰 Payments
        </NavLink>

        <NavLink to="/history" className="menu-item">
          📋 History
        </NavLink>

        <NavLink to="/reminders" className="menu-item">
          🔔 Reminders
        </NavLink>

      </nav>

    </aside>
  );
}

export default Sidebar;
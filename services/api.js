import "./index.css";

function App() {
  return (
    <div className="app">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>💧 RO Manager</h2>

        <nav>
          <button>🏠 Dashboard</button>
          <button>👥 Customers</button>
          <button>📍 Routes</button>
          <button>🔧 Services</button>
          <button>💰 Payments</button>
          <button>📋 History</button>
          <button>🔔 Reminders</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back 👋</p>
          </div>

          <div className="profile">
            👤 Admin
          </div>
        </header>

        {/* Stats */}
        <section className="stats">

          <div className="stat-card">
            <span>Today's Pending</span>
            <h2>12</h2>
            <p>Customers</p>
          </div>

          <div className="stat-card">
            <span>Today's Service</span>
            <h2>5</h2>
            <p>Services</p>
          </div>

          <div className="stat-card">
            <span>Payment Pending</span>
            <h2>₹3,500</h2>
            <p>Outstanding</p>
          </div>

          <div className="stat-card">
            <span>Service Due</span>
            <h2>8</h2>
            <p>This week</p>
          </div>

        </section>

        {/* Route Section */}
        <section className="section">

          <div className="section-header">
            <h2>📍 Route-wise Pending</h2>
            <button className="view-btn">View All</button>
          </div>

          <div className="route-grid">

            <div className="route-card">
              <h3>Nangal</h3>
              <strong>8</strong>
              <p>Pending Customers</p>
            </div>

            <div className="route-card">
              <h3>Mojowal</h3>
              <strong>5</strong>
              <p>Pending Customers</p>
            </div>

            <div className="route-card">
              <h3>Anandpur Sahib</h3>
              <strong>11</strong>
              <p>Pending Customers</p>
            </div>

          </div>

        </section>

        {/* Today's Customers */}
        <section className="section">

          <div className="section-header">
            <h2>🔧 Today's Services</h2>
            <button className="view-btn">View All</button>
          </div>

          <div className="customer-list">

            <div className="customer">
              <div>
                <h3>Ravi Kumar</h3>
                <p>📍 Mojowal • Aquaguard</p>
              </div>

              <span className="status pending">
                Pending
              </span>
            </div>

            <div className="customer">
              <div>
                <h3>Sukhwinder Singh</h3>
                <p>📍 Nangal • Kent RO</p>
              </div>

              <span className="status pending">
                Pending
              </span>
            </div>

            <div className="customer">
              <div>
                <h3>Amit Kumar</h3>
                <p>📍 Anandpur Sahib • Aquaguard</p>
              </div>

              <span className="status done">
                Done
              </span>
            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;
import StatCard from "../components/StatCard";
import CustomerCard from "../components/CustomerCard";
import { customers } from "../data/dummyData";

function Dashboard() {
  const pendingCustomers = customers.filter(
    (customer) => customer.paymentPending > 0
  );

  return (
    <div className="dashboard">

      {/* Page Heading */}
      <div className="page-heading">
        <h2>Dashboard</h2>
        <p>Today's overview</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">

        <StatCard
          title="Today's Pending"
          value="12"
          subtitle="Customers"
          icon="🔧"
        />

        <StatCard
          title="Today's Service"
          value="5"
          subtitle="Services"
          icon="🛠️"
        />

        <StatCard
          title="Payment Pending"
          value="₹3,500"
          subtitle="Outstanding"
          icon="💰"
        />

        <StatCard
          title="Service Due"
          value="8"
          subtitle="This week"
          icon="🔔"
        />

      </div>

      {/* Route-wise Pending */}
      <section className="dashboard-section">

        <div className="section-title">
          <h2>📍 Route-wise Pending</h2>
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

      {/* Customers */}
      <section className="dashboard-section">

        <div className="section-title">
          <h2>🔧 Pending Customers</h2>
        </div>

        <div className="customer-list">

          {pendingCustomers.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default Dashboard;
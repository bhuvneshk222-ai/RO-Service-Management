import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CUSTOMER_KEY = "ro_customers";

function Reminders() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    loadCustomers();
  }, []);

  function loadCustomers() {
    const saved =
      localStorage.getItem(CUSTOMER_KEY);

    if (saved) {
      setCustomers(JSON.parse(saved));
    } else {
      setCustomers([]);
    }
  }

  function getDaysDifference(dateString) {
    if (!dateString) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const serviceDate = new Date(dateString);
    serviceDate.setHours(0, 0, 0, 0);

    const difference =
      serviceDate - today;

    return Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );
  }

  const reminders = customers
    .filter((customer) => customer.nextService)
    .map((customer) => ({
      ...customer,
      daysLeft: getDaysDifference(
        customer.nextService
      )
    }));

  const overdue = reminders.filter(
    (customer) => customer.daysLeft < 0
  );

  const dueSoon = reminders.filter(
    (customer) =>
      customer.daysLeft >= 0 &&
      customer.daysLeft <= 7
  );

  const upcoming = reminders.filter(
    (customer) =>
      customer.daysLeft > 7
  );

  function openCustomer(id) {
    navigate(`/customers/${id}`);
  }

  function getMessage(customer) {
    if (customer.daysLeft < 0) {
      return `Service overdue by ${Math.abs(
        customer.daysLeft
      )} day(s)`;
    }

    if (customer.daysLeft === 0) {
      return "Service due today";
    }

    return `Service due in ${customer.daysLeft} day(s)`;
  }

  function ReminderCard({ customer, type }) {
    return (
      <div className={`reminder-card ${type}`}>

        <div className="reminder-icon">
          {type === "overdue"
            ? "🔴"
            : type === "soon"
            ? "🟡"
            : "🟢"}
        </div>

        <div className="reminder-info">

          <h3>{customer.name}</h3>

          <p>
            📱 {customer.mobile}
          </p>

          <p>
            📍 {customer.route}
          </p>

          <strong>
            Service Date: {customer.nextService}
          </strong>

          <span>
            {getMessage(customer)}
          </span>

        </div>

        <button
          className="view-btn"
          onClick={() =>
            openCustomer(customer.id)
          }
        >
          View
        </button>

      </div>
    );
  }

  return (
    <div className="reminders-page">

      {/* HEADER */}

      <div className="page-heading">

        <div>

          <h2>🔔 Service Reminders</h2>

          <p>
            Customers whose RO service is due
          </p>

        </div>

        <button
          className="secondary-btn"
          onClick={loadCustomers}
        >
          ↻ Refresh
        </button>

      </div>


      {/* SUMMARY */}

      <div className="reminder-summary">

        <div className="summary-card overdue-summary">

          <span>🔴</span>

          <div>
            <strong>{overdue.length}</strong>
            <p>Overdue</p>
          </div>

        </div>


        <div className="summary-card soon-summary">

          <span>🟡</span>

          <div>
            <strong>{dueSoon.length}</strong>
            <p>Due Soon</p>
          </div>

        </div>


        <div className="summary-card upcoming-summary">

          <span>🟢</span>

          <div>
            <strong>{upcoming.length}</strong>
            <p>Upcoming</p>
          </div>

        </div>

      </div>


      {/* OVERDUE */}

      <div className="reminder-section">

        <div className="section-heading">

          <div>

            <h2>🔴 Overdue</h2>

            <p>
              Service date has already passed
            </p>

          </div>

          <span className="reminder-count">
            {overdue.length}
          </span>

        </div>


        {overdue.length === 0 ? (

          <div className="empty-reminder">
            No overdue services 🎉
          </div>

        ) : (

          <div className="reminder-list">

            {overdue.map((customer) => (
              <ReminderCard
                key={customer.id}
                customer={customer}
                type="overdue"
              />
            ))}

          </div>

        )}

      </div>


      {/* DUE SOON */}

      <div className="reminder-section">

        <div className="section-heading">

          <div>

            <h2>🟡 Due Soon</h2>

            <p>
              Service due within 7 days
            </p>

          </div>

          <span className="reminder-count">
            {dueSoon.length}
          </span>

        </div>


        {dueSoon.length === 0 ? (

          <div className="empty-reminder">
            No services due in the next 7 days.
          </div>

        ) : (

          <div className="reminder-list">

            {dueSoon.map((customer) => (
              <ReminderCard
                key={customer.id}
                customer={customer}
                type="soon"
              />
            ))}

          </div>

        )}

      </div>


      {/* UPCOMING */}

      <div className="reminder-section">

        <div className="section-heading">

          <div>

            <h2>🟢 Upcoming</h2>

            <p>
              Future service appointments
            </p>

          </div>

          <span className="reminder-count">
            {upcoming.length}
          </span>

        </div>


        {upcoming.length === 0 ? (

          <div className="empty-reminder">
            No upcoming services.
          </div>

        ) : (

          <div className="reminder-list">

            {upcoming.map((customer) => (
              <ReminderCard
                key={customer.id}
                customer={customer}
                type="upcoming"
              />
            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Reminders;
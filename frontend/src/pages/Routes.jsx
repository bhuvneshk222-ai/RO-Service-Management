import { useEffect, useMemo, useState } from "react";
import { initialRoutes } from "../data/routesData";

const ROUTES_KEY = "ro_routes";
const CUSTOMERS_KEY = "ro_customers";
const SERVICES_KEY = "ro_services";

const SERVICE_OPTIONS = [
  "General Service",
  "Filter Change",
  "Membrane Change",
  "UV Filter",
  "RO Installation",
  "RO Repair",
  "Pump Change",
  "Motor Change",
  "TDS Check",
  "Other",
];

function Routes() {
  /* =========================
     ROUTES
  ========================= */

  const [routes, setRoutes] = useState(() => {
    const saved = localStorage.getItem(ROUTES_KEY);

    return saved ? JSON.parse(saved) : initialRoutes;
  });

  /* =========================
     CUSTOMERS
  ========================= */

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem(CUSTOMERS_KEY);

    return saved ? JSON.parse(saved) : [];
  });

  /* =========================
     SERVICE HISTORY
  ========================= */

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem(SERVICES_KEY);

    return saved ? JSON.parse(saved) : [];
  });

  /* =========================
     ROUTE SELECTION
  ========================= */

  const [selectedRoute, setSelectedRoute] = useState(null);

  /* =========================
     ADD / EDIT ROUTE
  ========================= */

  const [showRouteForm, setShowRouteForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [routeName, setRouteName] = useState("");
  const [areas, setAreas] = useState("");

  /* =========================
     SERVICE MODAL
  ========================= */

  const [serviceCustomer, setServiceCustomer] = useState(null);

  const [serviceType, setServiceType] = useState(
    "General Service"
  );

  const [otherWork, setOtherWork] = useState("");

  const [serviceAmount, setServiceAmount] = useState("");

  const [amountReceived, setAmountReceived] = useState("");

  const [paymentMode, setPaymentMode] = useState("Cash");

  const [serviceNotes, setServiceNotes] = useState("");

  const [nextServiceDate, setNextServiceDate] = useState("");

  /* =========================
     SAVE LOCAL STORAGE
  ========================= */

  useEffect(() => {
    localStorage.setItem(
      ROUTES_KEY,
      JSON.stringify(routes)
    );
  }, [routes]);

  useEffect(() => {
    localStorage.setItem(
      CUSTOMERS_KEY,
      JSON.stringify(customers)
    );
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(
      SERVICES_KEY,
      JSON.stringify(services)
    );
  }, [services]);

  /* =========================
     ROUTE FUNCTIONS
  ========================= */

  function openAddRoute() {
    setEditingId(null);
    setRouteName("");
    setAreas("");
    setShowRouteForm(true);
  }

  function openEditRoute(route) {
    setEditingId(route.id);
    setRouteName(route.name || "");
    setAreas(route.areas || "");
    setShowRouteForm(true);
  }

  function saveRoute(e) {
    e.preventDefault();

    if (!routeName.trim()) {
      alert("Route name required hai.");
      return;
    }

    if (editingId) {
      setRoutes(
        routes.map((route) =>
          route.id === editingId
            ? {
                ...route,
                name: routeName.trim(),
                areas: areas.trim(),
              }
            : route
        )
      );
    } else {
      const newRoute = {
        id: Date.now(),
        name: routeName.trim(),
        areas: areas.trim(),
      };

      setRoutes([...routes, newRoute]);
    }

    setShowRouteForm(false);
    setEditingId(null);
    setRouteName("");
    setAreas("");
  }

  function deleteRoute(id) {
    const confirmDelete = window.confirm(
      "Kya aap is route ko delete karna chahte hain?"
    );

    if (!confirmDelete) return;

    setRoutes(
      routes.filter((route) => route.id !== id)
    );

    if (selectedRoute?.id === id) {
      setSelectedRoute(null);
    }
  }

  /* =========================
     ROUTE CUSTOMERS
  ========================= */

  const routeCustomers = useMemo(() => {
    if (!selectedRoute) return [];

    return customers.filter(
      (customer) =>
        String(customer.route).trim().toLowerCase() ===
        String(selectedRoute.name).trim().toLowerCase()
    );
  }, [customers, selectedRoute]);

  /* =========================
     PENDING CUSTOMERS
  ========================= */

  const pendingCustomers = useMemo(() => {
    return routeCustomers.filter((customer) => {
      const pendingPayment =
        Number(customer.paymentPending || 0) > 0;

      const pendingWork =
        customer.pendingWork &&
        String(customer.pendingWork).trim() !== "";

      return pendingPayment || pendingWork;
    });
  }, [routeCustomers]);

  /* =========================
     SERVICE MODAL
  ========================= */

  function openService(customer) {
    setServiceCustomer(customer);

    setServiceType("General Service");
    setOtherWork("");
    setServiceAmount("");
    setAmountReceived("");
    setPaymentMode("Cash");
    setServiceNotes("");
    setNextServiceDate(customer.nextService || "");
  }

  function closeService() {
    setServiceCustomer(null);

    setServiceType("General Service");
    setOtherWork("");
    setServiceAmount("");
    setAmountReceived("");
    setPaymentMode("Cash");
    setServiceNotes("");
    setNextServiceDate("");
  }

  /* =========================
     SAVE SERVICE
  ========================= */

  function saveService(e) {
    e.preventDefault();

    if (!serviceCustomer) return;

    const amount = Number(serviceAmount || 0);
    const received = Number(amountReceived || 0);

    if (amount <= 0) {
      alert("Service amount enter karo.");
      return;
    }

    if (received < 0) {
      alert("Received amount galat hai.");
      return;
    }

    if (received > amount) {
      alert(
        "Received amount service amount se zyada nahi ho sakta."
      );
      return;
    }

    const remaining = amount - received;

    const work =
      serviceType === "Other"
        ? otherWork.trim() || "Other Work"
        : serviceType;

    const today = new Date()
      .toISOString()
      .split("T")[0];

    /* New service record */

    const newService = {
      id: Date.now(),

      customerId: serviceCustomer.id,

      customerName: serviceCustomer.name,

      mobile: serviceCustomer.mobile || "",

      route: serviceCustomer.route || "",

      date: today,

      work: work,

      serviceAmount: amount,

      amountReceived: received,

      paymentMode: paymentMode,

      remaining: remaining,

      notes: serviceNotes.trim(),

      nextService: nextServiceDate || "",
    };

    setServices((prev) => [
      ...prev,
      newService,
    ]);

    /* Previous pending amount + new remaining */

    const previousPending = Number(
      serviceCustomer.paymentPending || 0
    );

    const totalPending =
      previousPending + remaining;

    /* Update customer */

    const updatedCustomers = customers.map(
      (customer) => {
        if (customer.id !== serviceCustomer.id) {
          return customer;
        }

        return {
          ...customer,

          lastService: today,

          nextService:
            nextServiceDate ||
            customer.nextService ||
            "",

          paymentPending: totalPending,

          pendingWork: "",

          notes: serviceNotes.trim(),
        };
      }
    );

    setCustomers(updatedCustomers);

    alert(
      `Service saved successfully!\n\n` +
        `Work: ${work}\n` +
        `Amount: ₹${amount}\n` +
        `Received: ₹${received}\n` +
        `Remaining: ₹${remaining}`
    );

    closeService();
  }

  /* =========================
     ROUTE TOTALS
  ========================= */

  const routeStats = useMemo(() => {
    let total = 0;
    let pending = 0;

    routeCustomers.forEach((customer) => {
      total += Number(customer.paymentPending || 0);

      if (
        Number(customer.paymentPending || 0) > 0 ||
        customer.pendingWork
      ) {
        pending++;
      }
    });

    return {
      total,
      pending,
    };
  }, [routeCustomers]);

  /* =========================
     UI
  ========================= */

  return (
    <div className="routes-page">

      {/* =====================
          PAGE HEADING
      ===================== */}

      <div className="page-heading customer-heading">

        <div>
          <h2>📍 Route Planning</h2>

          <p>
            Route select karo aur dekho kis customer ka
            service / kaam pending hai.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={openAddRoute}
        >
          + Add Route
        </button>

      </div>

      {/* =====================
          ROUTES
      ===================== */}

      <div className="routes-admin-grid">

        {routes.map((route) => {

          const count = customers.filter(
            (customer) =>
              String(customer.route)
                .trim()
                .toLowerCase() ===
              String(route.name)
                .trim()
                .toLowerCase()
          ).length;

          const pendingCount =
            customers.filter((customer) => {
              const sameRoute =
                String(customer.route)
                  .trim()
                  .toLowerCase() ===
                String(route.name)
                  .trim()
                  .toLowerCase();

              const pendingPayment =
                Number(
                  customer.paymentPending || 0
                ) > 0;

              const pendingWork =
                customer.pendingWork &&
                String(
                  customer.pendingWork
                ).trim() !== "";

              return (
                sameRoute &&
                (pendingPayment ||
                  pendingWork)
              );
            }).length;

          return (
            <div
              className={`route-admin-card ${
                selectedRoute?.id === route.id
                  ? "selected-route"
                  : ""
              }`}
              key={route.id}
            >

              <div
                className="route-admin-icon"
                onClick={() =>
                  setSelectedRoute(route)
                }
              >
                📍
              </div>

              <h3
                onClick={() =>
                  setSelectedRoute(route)
                }
              >
                {route.name}
              </h3>

              <p>
                {route.areas ||
                  "No area information"}
              </p>

              <div className="route-counts">

                <span>
                  👥 {count} Customers
                </span>

                <span>
                  🔧 {pendingCount} Pending
                </span>

              </div>

              <div className="route-actions">

                <button
                  className="primary-btn"
                  onClick={() =>
                    setSelectedRoute(route)
                  }
                >
                  Plan Route
                </button>

                <button
                  className="edit-btn"
                  onClick={() =>
                    openEditRoute(route)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteRoute(route.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>
          );
        })}

      </div>

      {/* =====================
          SELECTED ROUTE
      ===================== */}

      {selectedRoute && (

        <div className="route-planning-section">

          <div className="route-planning-header">

            <div>
              <h2>
                🚗 Today's Route:{" "}
                {selectedRoute.name}
              </h2>

              <p>
                {selectedRoute.areas}
              </p>
            </div>

            <button
              className="cancel-btn"
              onClick={() =>
                setSelectedRoute(null)
              }
            >
              Close
            </button>

          </div>

          {/* Stats */}

          <div className="route-stats">

            <div className="route-stat-card">
              <span>👥</span>
              <strong>
                {routeCustomers.length}
              </strong>
              <small>Total Customers</small>
            </div>

            <div className="route-stat-card">
              <span>🔧</span>
              <strong>
                {routeStats.pending}
              </strong>
              <small>Pending Work</small>
            </div>

            <div className="route-stat-card">
              <span>💰</span>
              <strong>
                ₹{routeStats.total}
              </strong>
              <small>Pending Payment</small>
            </div>

          </div>

          {/* Pending Customers */}

          <div className="route-customer-list">

            <div className="section-title">

              <h3>
                🔧 Customers to Visit
              </h3>

              <span>
                {pendingCustomers.length} Pending
              </span>

            </div>

            {pendingCustomers.length === 0 ? (

              <div className="empty-state">
                <div>✅</div>
                <h3>
                  No pending customer
                </h3>
                <p>
                  Is route par abhi koi pending
                  service/work nahi hai.
                </p>
              </div>

            ) : (

              <div className="route-customer-cards">

                {pendingCustomers.map(
                  (customer) => (

                    <div
                      className="route-customer-card"
                      key={customer.id}
                    >

                      <div className="customer-main-info">

                        <h3>
                          {customer.name}
                        </h3>

                        <p>
                          📞 {customer.mobile}
                        </p>

                        <p>
                          📍 {customer.address}
                        </p>

                      </div>

                      <div className="customer-work-info">

                        <div>
                          <span>
                            RO Model
                          </span>

                          <strong>
                            {customer.roModel ||
                              "-"}
                          </strong>
                        </div>

                        <div>
                          <span>
                            Pending Work
                          </span>

                          <strong>
                            {customer.pendingWork ||
                              "Service Due"}
                          </strong>
                        </div>

                        <div>
                          <span>
                            Payment Pending
                          </span>

                          <strong className="pending-money">
                            ₹
                            {Number(
                              customer.paymentPending ||
                                0
                            )}
                          </strong>
                        </div>

                      </div>

                      <div className="customer-actions">

                        <a
                          className="call-btn"
                          href={`tel:${customer.mobile}`}
                        >
                          📞 Call
                        </a>

                        <button
                          className="service-btn"
                          onClick={() =>
                            openService(customer)
                          }
                        >
                          🔧 Add Service
                        </button>

                      </div>

                    </div>
                  )
                )}

              </div>
            )}

          </div>

        </div>
      )}

      {/* =====================
          ADD / EDIT ROUTE MODAL
      ===================== */}

      {showRouteForm && (

        <div className="modal-overlay">

          <div className="customer-modal">

            <div className="modal-header">

              <div>
                <h2>
                  {editingId
                    ? "Edit Route"
                    : "Add Route"}
                </h2>

                <p>
                  Route information enter karo
                </p>
              </div>

              <button
                className="close-btn"
                onClick={() =>
                  setShowRouteForm(false)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={saveRoute}>

              <div className="form-grid">

                <div className="form-group">

                  <label>
                    Route Name *
                  </label>

                  <input
                    value={routeName}
                    onChange={(e) =>
                      setRouteName(
                        e.target.value
                      )
                    }
                    placeholder="e.g. Nangal"
                  />

                </div>

                <div className="form-group">

                  <label>
                    Areas
                  </label>

                  <input
                    value={areas}
                    onChange={(e) =>
                      setAreas(
                        e.target.value
                      )
                    }
                    placeholder="e.g. Nangal and nearby villages"
                  />

                </div>

              </div>

              <div className="form-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() =>
                    setShowRouteForm(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                >
                  {editingId
                    ? "Update Route"
                    : "Save Route"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* =====================
          SERVICE MODAL
      ===================== */}

      {serviceCustomer && (

        <div className="modal-overlay">

          <div className="customer-modal service-modal">

            <div className="modal-header">

              <div>
                <h2>
                  🔧 Service Details
                </h2>

                <p>
                  Customer:{" "}
                  <strong>
                    {serviceCustomer.name}
                  </strong>
                </p>
              </div>

              <button
                className="close-btn"
                onClick={closeService}
              >
                ×
              </button>

            </div>

            <form onSubmit={saveService}>

              <div className="form-grid">

                {/* Service */}

                <div className="form-group">

                  <label>
                    Work / Service *
                  </label>

                  <select
                    value={serviceType}
                    onChange={(e) =>
                      setServiceType(
                        e.target.value
                      )
                    }
                  >
                    {SERVICE_OPTIONS.map(
                      (option) => (
                        <option
                          key={option}
                          value={option}
                        >
                          {option}
                        </option>
                      )
                    )}
                  </select>

                </div>

                {/* Other */}

                {serviceType === "Other" && (

                  <div className="form-group">

                    <label>
                      Other Work
                    </label>

                    <input
                      value={otherWork}
                      onChange={(e) =>
                        setOtherWork(
                          e.target.value
                        )
                      }
                      placeholder="Customer ne kya kaam karwaya?"
                    />

                  </div>
                )}

                {/* Amount */}

                <div className="form-group">

                  <label>
                    Service Amount *
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={serviceAmount}
                    onChange={(e) =>
                      setServiceAmount(
                        e.target.value
                      )
                    }
                    placeholder="₹ Amount"
                  />

                </div>

                {/* Received */}

                <div className="form-group">

                  <label>
                    Amount Received
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={amountReceived}
                    onChange={(e) =>
                      setAmountReceived(
                        e.target.value
                      )
                    }
                    placeholder="₹ Received"
                  />

                </div>

                {/* Payment Mode */}

                <div className="form-group">

                  <label>
                    Payment Mode
                  </label>

                  <select
                    value={paymentMode}
                    onChange={(e) =>
                      setPaymentMode(
                        e.target.value
                      )
                    }
                  >
                    <option value="Cash">
                      Cash
                    </option>

                    <option value="UPI">
                      UPI
                    </option>

                    <option value="Online">
                      Online
                    </option>

                  </select>

                </div>

                {/* Next Service */}

                <div className="form-group">

                  <label>
                    Next Service Date
                  </label>

                  <input
                    type="date"
                    value={nextServiceDate}
                    onChange={(e) =>
                      setNextServiceDate(
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>

              {/* Payment Preview */}

              <div className="payment-preview">

                <div>
                  <span>
                    Service Amount
                  </span>

                  <strong>
                    ₹
                    {Number(
                      serviceAmount || 0
                    )}
                  </strong>
                </div>

                <div>
                  <span>
                    Received
                  </span>

                  <strong>
                    ₹
                    {Number(
                      amountReceived || 0
                    )}
                  </strong>
                </div>

                <div>
                  <span>
                    Remaining
                  </span>

                  <strong className="remaining-amount">
                    ₹
                    {Math.max(
                      0,
                      Number(
                        serviceAmount || 0
                      ) -
                        Number(
                          amountReceived || 0
                        )
                    )}
                  </strong>
                </div>

              </div>

              {/* Notes */}

              <div className="form-group">

                <label>
                  Notes
                </label>

                <textarea
                  value={serviceNotes}
                  onChange={(e) =>
                    setServiceNotes(
                      e.target.value
                    )
                  }
                  placeholder="Customer ke kaam ke baare mein notes..."
                  rows="3"
                />

              </div>

              {/* Buttons */}

              <div className="form-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeService}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                >
                  💾 Save Service
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Routes;
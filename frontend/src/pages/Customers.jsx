import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { customers as initialCustomers } from "../data/dummyData";
import { initialRoutes } from "../data/routesData";

const STORAGE_KEY = "ro_customers";
const ROUTES_KEY = "ro_routes";

const emptyForm = {
  name: "",
  mobile: "",
  location: "",
  address: "",
  route: "",
  roModel: "",
  lastService: "",
  nextService: "",
  paymentPending: "",
  pendingWork: "",
  notes: ""
};

function Customers() {
const navigate = useNavigate();
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved
      ? JSON.parse(saved)
      : initialCustomers;
  });

  const [routes, setRoutes] = useState(() => {
    const savedRoutes = localStorage.getItem(ROUTES_KEY);

    return savedRoutes
      ? JSON.parse(savedRoutes)
      : initialRoutes;
  });

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);


  /* Save customers */

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(customers)
    );
  }, [customers]);


  /* Get latest routes */

  useEffect(() => {

    function loadRoutes() {

      const savedRoutes =
        localStorage.getItem(ROUTES_KEY);

      if (savedRoutes) {
        setRoutes(JSON.parse(savedRoutes));
      } else {
        setRoutes(initialRoutes);
      }

    }

    loadRoutes();

    window.addEventListener(
      "storage",
      loadRoutes
    );

    return () => {
      window.removeEventListener(
        "storage",
        loadRoutes
      );
    };

  }, []);


  /* Search */

  const filteredCustomers = customers.filter(
    (customer) => {

      const text = search.toLowerCase();

      return (
        customer.name
          .toLowerCase()
          .includes(text) ||

        customer.mobile.includes(search) ||

        customer.route
          .toLowerCase()
          .includes(text)
      );

    }
  );


  /* Form change */

  function handleChange(e) {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

  }


  /* Add customer */

  function openAddForm() {

    setEditingId(null);

    setForm(emptyForm);

    setShowForm(true);

  }


  /* Edit customer */

  function openEditForm(customer) {

    setEditingId(customer.id);

    setForm({
      name: customer.name || "",
      mobile: customer.mobile || "",
      address: customer.address || "",
      location: customer.location || "",
      route: customer.route || "",
      roModel: customer.roModel || "",
      lastService: customer.lastService || "",
      nextService: customer.nextService || "",
      paymentPending:
        customer.paymentPending || "",
      pendingWork:
        customer.pendingWork || "",
      notes: customer.notes || ""
    });

    setShowForm(true);

  }


  /* Save customer */

  function saveCustomer(e) {

    e.preventDefault();

    if (
      !form.name ||
      !form.mobile ||
      !form.route
    ) {

      alert(
        "Name, Mobile aur Route required hain."
      );

      return;
    }


    if (editingId) {

      setCustomers(
        customers.map((customer) =>
          customer.id === editingId
            ? {
                ...customer,
                ...form,
                paymentPending:
                  Number(
                    form.paymentPending
                  ) || 0
              }
            : customer
        )
      );

    } else {

      const newCustomer = {

        id: Date.now(),

        ...form,

        paymentPending:
          Number(
            form.paymentPending
          ) || 0
      };

      setCustomers([
        ...customers,
        newCustomer
      ]);

    }


    setForm(emptyForm);

    setEditingId(null);

    setShowForm(false);

  }


  /* Delete customer */

  function deleteCustomer(id) {

    const confirmDelete =
      window.confirm(
        "Kya aap is customer ko delete karna chahte hain?"
      );

    if (!confirmDelete) return;

    setCustomers(
      customers.filter(
        (customer) =>
          customer.id !== id
      )
    );

  }


  return (

    <div className="customers-page">


      {/* PAGE HEADING */}

      <div className="page-heading customer-heading">

        <div>

          <h2>Customers</h2>

          <p>
            Manage all your RO customers
          </p>

        </div>


        <button
          className="primary-btn"
          onClick={openAddForm}
        >
          + Add Customer
        </button>

      </div>


      {/* SEARCH */}

      <div className="search-box">

        🔍

        <input
          type="text"
          placeholder="Search by name, mobile or route..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* CUSTOMER TABLE */}

      <div className="customer-table">


        <div className="table-header">

          <span>Customer</span>

          <span>Route</span>

          <span>RO Model</span>

          <span>Next Service</span>

          <span>Payment</span>

          <span>Action</span>

        </div>


        {filteredCustomers.map(
          (customer) => (

            <div
              className="table-row"
              key={customer.id}
            >


              <div>

                <strong>
                  {customer.name}
                </strong>

                <small>
                  {customer.mobile}
                </small>

              </div>


              <span>
                {customer.route}
              </span>


              <span>
                {customer.roModel || "-"}
              </span>


              <span>
                {customer.nextService || "-"}
              </span>


              <span>

                {customer.paymentPending >
                0 ? (

                  <b className="payment-pending">
                    ₹
                    {customer.paymentPending}
                  </b>

                ) : (

                  <b className="payment-paid">
                    Paid
                  </b>

                )}

              </span>


              <div className="action-buttons">

  <button
    className="view-btn"
    onClick={() =>
      navigate(`/customers/${customer.id}`)
    }
  >
    View
  </button>

  <button
    className="edit-btn"
    onClick={() =>
      openEditForm(customer)
    }
  >
    Edit
  </button>

  <button
    className="delete-btn"
    onClick={() =>
      deleteCustomer(customer.id)
    }
  >
    Delete
  </button>

</div>

            </div>

          )
        )}


        {filteredCustomers.length === 0 && (

          <div className="no-customers">
            No customers found.
          </div>

        )}

      </div>


      {/* ADD / EDIT FORM */}

      {showForm && (

        <div className="modal-overlay">


          <div className="customer-modal">


            <div className="modal-header">


              <div>

                <h2>

                  {editingId
                    ? "Edit Customer"
                    : "Add Customer"}

                </h2>


                <p>
                  Enter customer information below
                </p>

              </div>


              <button
                className="close-btn"
                onClick={() =>
                  setShowForm(false)
                }
              >
                ×
              </button>

            </div>


            <form onSubmit={saveCustomer}>


              <div className="form-grid">


                {/* NAME */}

                <div className="form-group">

                  <label>
                    Customer Name *
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter name"
                  />

                </div>


                {/* MOBILE */}

                <div className="form-group">

                  <label>
                    Mobile Number *
                  </label>

                  <input
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="Enter mobile"
                  />

                </div>


                {/* ADDRESS */}

                <div className="form-group full-width">

                  <label>
                    Address
                  </label>

                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Customer address"
                  />

                </div>
{/* LOCATION */}

<div className="form-group full-width">

  <label>
    📍 Google Maps Location
  </label>

  <input
    name="location"
    value={form.location}
    onChange={handleChange}
    placeholder="Paste Google Maps link"
  />

</div>

                {/* ROUTE DROPDOWN */}

                <div className="form-group">

                  <label>
                    Route *
                  </label>

                  <select
                    name="route"
                    value={form.route}
                    onChange={handleChange}
                  >

                    <option value="">
                      Select Route
                    </option>


                    {routes.map(
                      (route) => (

                        <option
                          key={route.id}
                          value={route.name}
                        >
                          {route.name}
                        </option>

                      )
                    )}

                  </select>

                </div>


                {/* RO MODEL */}

                <div className="form-group">

                  <label>
                    RO Model
                  </label>

                  <input
                    name="roModel"
                    value={form.roModel}
                    onChange={handleChange}
                    placeholder="e.g. Kent RO"
                  />

                </div>


                {/* LAST SERVICE */}

                <div className="form-group">

                  <label>
                    Last Service
                  </label>

                  <input
                    type="date"
                    name="lastService"
                    value={form.lastService}
                    onChange={handleChange}
                  />

                </div>


                {/* NEXT SERVICE */}

                <div className="form-group">

                  <label>
                    Next Service
                  </label>

                  <input
                    type="date"
                    name="nextService"
                    value={form.nextService}
                    onChange={handleChange}
                  />

                </div>


                {/* PAYMENT */}

                <div className="form-group">

                  <label>
                    Payment Pending
                  </label>

                  <input
                    type="number"
                    name="paymentPending"
                    value={
                      form.paymentPending
                    }
                    onChange={handleChange}
                    placeholder="₹ Amount"
                  />

                </div>


                {/* PENDING WORK */}

                <div className="form-group">

                  <label>
                    Pending Work
                  </label>

                  <input
                    name="pendingWork"
                    value={form.pendingWork}
                    onChange={handleChange}
                    placeholder="Filter change etc."
                  />

                </div>


                {/* NOTES */}

                <div className="form-group full-width">

                  <label>
                    Notes
                  </label>

                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Additional notes..."
                    rows="3"
                  />

                </div>

              </div>


              {/* BUTTONS */}

              <div className="form-actions">


                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() =>
                    setShowForm(false)
                  }
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="primary-btn"
                >

                  {editingId
                    ? "Update Customer"
                    : "Save Customer"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );

}

export default Customers;
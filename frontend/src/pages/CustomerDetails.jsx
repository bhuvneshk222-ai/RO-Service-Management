import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const CUSTOMER_KEY = "ro_customers";
const SERVICE_KEY = "ro_services";

function CustomerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [services, setServices] = useState([]);

  const [showServiceForm, setShowServiceForm] = useState(false);

  const [serviceForm, setServiceForm] = useState({
    workDone: "",
    filtersChanged: "",
    partsChanged: "",
    amount: "",
    paymentStatus: "Pending",
    notes: ""
  });

  useEffect(() => {
    const savedCustomers =
      localStorage.getItem(CUSTOMER_KEY);

    if (savedCustomers) {
      const allCustomers = JSON.parse(savedCustomers);

      const foundCustomer = allCustomers.find(
        (item) => String(item.id) === String(id)
      );

      setCustomer(foundCustomer || null);
    }

    const savedServices =
      localStorage.getItem(SERVICE_KEY);

    if (savedServices) {
      const allServices = JSON.parse(savedServices);

      setServices(
        allServices.filter(
          (service) =>
            String(service.customerId) === String(id)
        )
      );
    }
  }, [id]);

  function handleServiceChange(e) {
    const { name, value } = e.target;

    setServiceForm({
      ...serviceForm,
      [name]: value
    });
  }

  function saveService(e) {
    e.preventDefault();

    if (!serviceForm.workDone) {
      alert("Work Done required hai.");
      return;
    }
// Today's date
const today = new Date();

const todayString = today
  .toISOString()
  .split("T")[0];

// Next service after 6 months
const nextServiceDate = new Date(today);

nextServiceDate.setMonth(
  nextServiceDate.getMonth() + 6
);

const nextServiceString = nextServiceDate
  .toISOString()
  .split("T")[0];
    const newService = {
      id: Date.now(),
      customerId: customer.id,
      serviceDate: todayString,
      workDone: serviceForm.workDone,
      filtersChanged: serviceForm.filtersChanged,
      partsChanged: serviceForm.partsChanged,
      amount: Number(serviceForm.amount) || 0,
      paymentStatus: serviceForm.paymentStatus,
      notes: serviceForm.notes
    };

    const savedServices =
      localStorage.getItem(SERVICE_KEY);

    const allServices = savedServices
      ? JSON.parse(savedServices)
      : [];

    const updatedServices = [
      ...allServices,
      newService
    ];

    localStorage.setItem(
      SERVICE_KEY,
      JSON.stringify(updatedServices)
    );

    setServices([
      ...services,
      newService
    ]);

    // Update customer service dates

const savedCustomers =
  localStorage.getItem(CUSTOMER_KEY);

const allCustomers = savedCustomers
  ? JSON.parse(savedCustomers)
  : [];

const updatedCustomers = allCustomers.map(
  (item) =>
    String(item.id) === String(customer.id)
      ? {
          ...item,
          lastService: todayString,
          nextService: nextServiceString,
          pendingWork: ""
        }
      : item
);

localStorage.setItem(
  CUSTOMER_KEY,
  JSON.stringify(updatedCustomers)
);

// Update customer on screen

const updatedCustomer =
  updatedCustomers.find(
    (item) =>
      String(item.id) === String(customer.id)
  );

setCustomer(updatedCustomer);
    setServiceForm({
      workDone: "",
      filtersChanged: "",
      partsChanged: "",
      amount: "",
      paymentStatus: "Pending",
      notes: ""
    });

    setShowServiceForm(false);

   alert(
  `Service successfully saved!\n\nLast Service: ${todayString}\nNext Service: ${nextServiceString}`
);
  }

  if (!customer) {
    return (
      <div className="page-content">
        <h2>Customer Not Found</h2>

        <button
          className="primary-btn"
          onClick={() => navigate("/customers")}
        >
          ← Back to Customers
        </button>
      </div>
    );
  }

  return (
    <div className="customer-details-page">

      {/* Back */}

      <button
        className="back-btn"
        onClick={() => navigate("/customers")}
      >
        ← Back to Customers
      </button>

      {/* Customer Header */}

      <div className="customer-details-header">

        <div>

          <h2>{customer.name}</h2>

          <p>
            Customer ID: {customer.id}
          </p>

        </div>

        <button
          className="primary-btn"
          onClick={() => setShowServiceForm(true)}
        >
          + Add Service
        </button>

      </div>

      {/* Customer Information */}

      <div className="details-grid">

        <div className="detail-card">

          <h3>👤 Customer Information</h3>

          <div className="detail-item">
            <span>Name</span>
            <strong>{customer.name}</strong>
          </div>

          <div className="detail-item">
            <span>Mobile</span>
            <strong>{customer.mobile}</strong>
          </div>

          <div className="detail-item">
            <span>Address</span>
            <strong>
              {customer.address || "-"}
            </strong>
          </div>

          <div className="detail-item">
            <span>Route</span>
            <strong>{customer.route}</strong>
          </div>

        </div>


        <div className="detail-card">

          <h3>💧 RO Information</h3>

          <div className="detail-item">
            <span>RO Model</span>
            <strong>
              {customer.roModel || "-"}
            </strong>
          </div>

          <div className="detail-item">
            <span>Last Service</span>
            <strong>
              {customer.lastService || "-"}
            </strong>
          </div>

          <div className="detail-item">
            <span>Next Service</span>
            <strong>
              {customer.nextService || "-"}
            </strong>
          </div>

          <div className="detail-item">
            <span>Pending Work</span>
            <strong>
              {customer.pendingWork || "-"}
            </strong>
          </div>

        </div>


        <div className="detail-card">

          <h3>💰 Payment</h3>

          <div className="payment-big">

            ₹{customer.paymentPending || 0}

          </div>

          <p>
            {customer.paymentPending > 0
              ? "Payment Pending"
              : "All Payments Clear"}
          </p>

        </div>


        <div className="detail-card">

          <h3>📝 Notes</h3>

          <p className="notes-text">
            {customer.notes || "No notes available"}
          </p>

        </div>

      </div>


      {/* Service History */}

      <div className="service-history-section">

        <div className="section-heading">

          <div>

            <h2>Service History</h2>

            <p>
              Previous services performed for this customer
            </p>

          </div>

          <button
            className="primary-btn"
            onClick={() => setShowServiceForm(true)}
          >
            + Service Done
          </button>

        </div>


        {services.length === 0 ? (

          <div className="empty-history">

            <div>🔧</div>

            <h3>No Service History</h3>

            <p>
              No service has been recorded yet.
            </p>

          </div>

        ) : (

          <div className="service-history-list">

            {[...services]
              .reverse()
              .map((service) => (

                <div
                  className="service-history-card"
                  key={service.id}
                >

                  <div className="service-date">

                    <strong>
                      {service.serviceDate}
                    </strong>

                    <span>
                      SERVICE
                    </span>

                  </div>


                  <div className="service-info">

                    <h3>
                      {service.workDone}
                    </h3>

                    <p>
                      Filter Changed:{" "}
                      {service.filtersChanged || "No"}
                    </p>

                    <p>
                      Part Changed:{" "}
                      {service.partsChanged || "No"}
                    </p>

                    {service.notes && (
                      <p>
                        Notes: {service.notes}
                      </p>
                    )}

                  </div>


                  <div className="service-payment">

                    <strong>
                      ₹{service.amount}
                    </strong>

                    <span
                      className={
                        service.paymentStatus === "Paid"
                          ? "payment-paid"
                          : "payment-pending"
                      }
                    >
                      {service.paymentStatus}
                    </span>

                  </div>

                </div>

              ))}

          </div>

        )}

      </div>


      {/* Add Service Modal */}

      {showServiceForm && (

        <div className="modal-overlay">

          <div className="customer-modal">

            <div className="modal-header">

              <div>

                <h2>Service Done</h2>

                <p>
                  Record today's service
                </p>

              </div>

              <button
                className="close-btn"
                onClick={() =>
                  setShowServiceForm(false)
                }
              >
                ×
              </button>

            </div>


            <form onSubmit={saveService}>

              <div className="form-grid">

                <div className="form-group">

                  <label>Work Done *</label>

                  <input
                    name="workDone"
                    value={serviceForm.workDone}
                    onChange={handleServiceChange}
                    placeholder="e.g. Regular Service"
                  />

                </div>


                <div className="form-group">

                  <label>Filter Changed</label>

                  <input
                    name="filtersChanged"
                    value={
                      serviceForm.filtersChanged
                    }
                    onChange={handleServiceChange}
                    placeholder="e.g. Sediment Filter"
                  />

                </div>


                <div className="form-group">

                  <label>Part Changed</label>

                  <input
                    name="partsChanged"
                    value={
                      serviceForm.partsChanged
                    }
                    onChange={handleServiceChange}
                    placeholder="e.g. Membrane"
                  />

                </div>


                <div className="form-group">

                  <label>Amount</label>

                  <input
                    type="number"
                    name="amount"
                    value={serviceForm.amount}
                    onChange={handleServiceChange}
                    placeholder="₹ Amount"
                  />

                </div>


                <div className="form-group">

                  <label>Payment Status</label>

                  <select
                    name="paymentStatus"
                    value={
                      serviceForm.paymentStatus
                    }
                    onChange={handleServiceChange}
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Paid">
                      Paid
                    </option>

                  </select>

                </div>


                <div className="form-group full-width">

                  <label>Notes</label>

                  <textarea
                    name="notes"
                    value={serviceForm.notes}
                    onChange={handleServiceChange}
                    placeholder="Service notes..."
                    rows="3"
                  />

                </div>

              </div>


              <div className="form-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() =>
                    setShowServiceForm(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                >
                  Save Service
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default CustomerDetails;
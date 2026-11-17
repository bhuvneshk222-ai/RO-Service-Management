import { useEffect, useMemo, useState } from "react";

const SERVICE_KEY = "ro_services";
const CUSTOMER_KEY = "ro_customers";

function Payments() {

  const [services, setServices] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All");

  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    const savedServices =
      localStorage.getItem(SERVICE_KEY);

    const savedCustomers =
      localStorage.getItem(CUSTOMER_KEY);

    if (savedServices) {
      setServices(JSON.parse(savedServices));
    }

    if (savedCustomers) {
      setCustomers(JSON.parse(savedCustomers));
    }

  }, []);


  // =========================
  // SUMMARY
  // =========================

  const totalAmount = useMemo(() => {

    return services.reduce(
      (total, service) =>
        total + Number(service.amount || 0),
      0
    );

  }, [services]);


  const totalReceived = useMemo(() => {

    return services.reduce(
      (total, service) =>
        total +
        Number(
          service.paymentReceived || 0
        ),
      0
    );

  }, [services]);


  const totalPending = useMemo(() => {

    return services.reduce(
      (total, service) =>
        total +
        Number(service.remaining || 0),
      0
    );

  }, [services]);


  // =========================
  // FILTER PAYMENTS
  // =========================

  const filteredServices = useMemo(() => {

    return services.filter(
      (service) => {

        const customerName =
          String(
            service.customerName || ""
          ).toLowerCase();

        const work =
          String(
            service.workDone || ""
          ).toLowerCase();

        const searchText =
          search.toLowerCase().trim();


        const matchesSearch =
          !searchText ||
          customerName.includes(
            searchText
          ) ||
          work.includes(
            searchText
          );


        const matchesPayment =
          paymentFilter === "All" ||
          service.paymentMode ===
            paymentFilter;


        return (
          matchesSearch &&
          matchesPayment
        );

      }
    );

  }, [
    services,
    search,
    paymentFilter
  ]);


  // =========================
  // REFRESH
  // =========================

  function refreshPayments() {

    const savedServices =
      localStorage.getItem(
        SERVICE_KEY
      );

    const savedCustomers =
      localStorage.getItem(
        CUSTOMER_KEY
      );

    setServices(
      savedServices
        ? JSON.parse(savedServices)
        : []
    );

    setCustomers(
      savedCustomers
        ? JSON.parse(savedCustomers)
        : []
    );

  }


  // =========================
  // DELETE SERVICE
  // =========================

  function deletePayment(id) {

    const confirmDelete =
      window.confirm(
        "Kya aap is payment/service record ko delete karna chahte hain?"
      );


    if (!confirmDelete) {
      return;
    }


    const updated =
      services.filter(
        (service) =>
          service.id !== id
      );


    setServices(updated);


    localStorage.setItem(
      SERVICE_KEY,
      JSON.stringify(updated)
    );

  }


  // =========================
  // FORMAT DATE
  // =========================

  function formatDate(date) {

    if (!date) {
      return "-";
    }

    const parts =
      date.split("-");

    if (parts.length !== 3) {
      return date;
    }

    return `${parts[2]}-${parts[1]}-${parts[0]}`;

  }


  // =========================
  // UI
  // =========================

  return (

    <div className="payments-page">


      {/* HEADER */}

      <div className="page-heading">

        <div>

          <h2>
            💰 Payment History
          </h2>

          <p>
            All service payments and
            pending amounts
          </p>

        </div>


        <button
          className="secondary-btn"
          onClick={refreshPayments}
        >
          ↻ Refresh
        </button>

      </div>


      {/* SUMMARY CARDS */}

      <div className="payment-summary-grid">


        <div className="payment-summary-card">

          <div className="summary-icon">
            💵
          </div>

          <div>

            <span>
              Total Service Amount
            </span>

            <strong>
              ₹{totalAmount.toLocaleString("en-IN")}
            </strong>

          </div>

        </div>


        <div className="payment-summary-card">

          <div className="summary-icon">
            ✅
          </div>

          <div>

            <span>
              Total Received
            </span>

            <strong>
              ₹{totalReceived.toLocaleString("en-IN")}
            </strong>

          </div>

        </div>


        <div className="payment-summary-card">

          <div className="summary-icon">
            ⏳
          </div>

          <div>

            <span>
              Total Pending
            </span>

            <strong>
              ₹{totalPending.toLocaleString("en-IN")}
            </strong>

          </div>

        </div>


        <div className="payment-summary-card">

          <div className="summary-icon">
            🧾
          </div>

          <div>

            <span>
              Total Transactions
            </span>

            <strong>
              {services.length}
            </strong>

          </div>

        </div>


      </div>


      {/* FILTERS */}

      <div className="payment-filters">


        <div className="payment-search">

          <span>
            🔍
          </span>

          <input
            type="text"
            placeholder="Search customer or service..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>


        <div className="payment-filter-buttons">

          {[
            "All",
            "Cash",
            "UPI",
            "Online"
          ].map(
            (mode) => (

              <button
                key={mode}
                className={
                  paymentFilter === mode
                    ? "active-filter"
                    : ""
                }
                onClick={() =>
                  setPaymentFilter(
                    mode
                  )
                }
              >
                {mode}
              </button>

            )
          )}

        </div>


      </div>


      {/* PAYMENT TABLE */}

      <div className="payments-table-container">


        {filteredServices.length === 0 ? (

          <div className="empty-payments">

            <div>
              💰
            </div>

            <h3>
              No payment records found
            </h3>

            <p>
              Jab service complete karke
              payment save hogi, record
              yahan automatically dikhega.
            </p>

          </div>

        ) : (

          <div className="table-wrapper">

            <table className="payments-table">

              <thead>

                <tr>

                  <th>
                    Customer
                  </th>

                  <th>
                    Date
                  </th>

                  <th>
                    Work / Service
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Received
                  </th>

                  <th>
                    Payment Mode
                  </th>

                  <th>
                    Remaining
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredServices.map(
                  (service) => (

                    <tr
                      key={service.id}
                    >

                      <td>

                        <strong>
                          {service.customerName ||
                            "Unknown Customer"}
                        </strong>

                      </td>


                      <td>
                        {formatDate(
                          service.serviceDate
                        )}
                      </td>


                      <td>

                        <div className="payment-work">

                          {service.workDone ||
                            "Service"}

                        </div>


                        {service.notes && (

                          <small>
                            {service.notes}
                          </small>

                        )}

                      </td>


                      <td>

                        <strong>
                          ₹
                          {Number(
                            service.amount || 0
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </strong>

                      </td>


                      <td>

                        <span className="received-amount">

                          ₹
                          {Number(
                            service.paymentReceived ||
                              0
                          ).toLocaleString(
                            "en-IN"
                          )}

                        </span>

                      </td>


                      <td>

                        <span
                          className={
                            `payment-mode-badge ` +
                            String(
                              service.paymentMode ||
                                ""
                            ).toLowerCase()
                          }
                        >

                          {service.paymentMode ||
                            "Cash"}

                        </span>

                      </td>


                      <td>

                        {Number(
                          service.remaining || 0
                        ) > 0 ? (

                          <span className="pending-amount">

                            ₹
                            {Number(
                              service.remaining
                            ).toLocaleString(
                              "en-IN"
                            )}

                          </span>

                        ) : (

                          <span className="paid-badge">

                            Paid ✓

                          </span>

                        )}

                      </td>


                      <td>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            deletePayment(
                              service.id
                            )
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>


    </div>

  );

}

export default Payments;
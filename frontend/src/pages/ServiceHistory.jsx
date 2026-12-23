import { useEffect, useState } from "react";

const HISTORY_KEY = "ro_service_history";

function ServiceHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  function loadHistory() {
    const savedHistory = localStorage.getItem(HISTORY_KEY);

    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch {
        setHistory([]);
      }
    } else {
      setHistory([]);
    }
  }

  function deleteHistory(id) {
    const confirmDelete = window.confirm(
      "Kya aap is history record ko delete karna chahte hain?"
    );

    if (!confirmDelete) return;

    const updatedHistory = history.filter(
      (item) => item.id !== id
    );

    setHistory(updatedHistory);

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(updatedHistory)
    );
  }

  return (
    <div className="history-page">

      <div className="page-heading">
        <div>
          <h2>📋 Service History</h2>
          <p>
            All completed RO services and work records
          </p>
        </div>

        <button
          className="secondary-btn"
          onClick={loadHistory}
        >
          ↻ Refresh
        </button>
      </div>

      <div className="history-summary">

        <div className="history-stat">
          <span>Total Services</span>
          <strong>{history.length}</strong>
        </div>

        <div className="history-stat">
          <span>Total Amount</span>
          <strong>
            ₹
            {history.reduce(
              (total, item) =>
                total + Number(item.amount || 0),
              0
            )}
          </strong>
        </div>

      </div>

      <div className="history-table-card">

        {history.length === 0 ? (

          <div className="empty-history">
            <div>📋</div>
            <h3>No Service History</h3>
            <p>
              Customer ki service complete hone ke baad
              history yahan दिखाई जाएगी.
            </p>
          </div>

        ) : (

          <div className="history-table-wrapper">

            <table className="history-table">

              <thead>
                <tr>
                  <th>Date</th>
                  <th>Customer</th>
                  <th>Route</th>
                  <th>Work / Service</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {history.map((item) => (

                  <tr key={item.id}>

                    <td>
                      {item.date || "-"}
                    </td>

                    <td>
                      <strong>
                        {item.customerName ||
                          item.name ||
                          "-"}
                      </strong>
                    </td>

                    <td>
                      {item.route || "-"}
                    </td>

                    <td>
                      {item.service ||
                        item.work ||
                        "-"}
                    </td>

                    <td>
                      ₹{Number(item.amount || 0)}
                    </td>

                    <td>
                      <span className="payment-badge">
                        {item.paymentMode ||
                          item.mode ||
                          "-"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteHistory(item.id)
                        }
                      >
                        Delete
                      </button>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default ServiceHistory;
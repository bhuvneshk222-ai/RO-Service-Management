function CustomerCard({ customer }) {
  return (
    <div className="customer-card">

      <div className="customer-info">

        <h3>{customer.name}</h3>

        <p>📍 {customer.route}</p>

        <p>🔧 {customer.roModel}</p>

      </div>

      <div className="customer-status">

        {customer.paymentPending > 0 ? (
          <span className="status pending">
            ₹{customer.paymentPending} Pending
          </span>
        ) : (
          <span className="status paid">
            Paid
          </span>
        )}

      </div>

    </div>
  );
}

export default CustomerCard;
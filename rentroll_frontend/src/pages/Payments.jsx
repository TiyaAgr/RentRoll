import { useState, useEffect } from 'react'
import './Payments.css'

function Payments() {
  const [payments, setPayments] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedTenant, setSelectedTenant] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentDate, setPaymentDate] = useState('');
  const [method, setMethod] = useState('Bank Transfer');
  const [type, setType] = useState('Rent');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': token };

        const paymentsRes = await fetch('http://localhost:5000/api/payments', { headers });
        const paymentsData = await paymentsRes.json();
        setPayments(paymentsData);

        const tenantsRes = await fetch('http://localhost:5000/api/tenants', { headers });
        const tenantsData = await tenantsRes.json();
        setTenants(tenantsData);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddPayment = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify({
          tenantId: selectedTenant,
          amount: Number(amount),
          paymentDate: paymentDate,
          method: method,
          type: type,
          notes: notes
        })
      });

      if (response.ok) {
        setSelectedTenant('');
        setAmount('');
        setPaymentDate('');
        setNotes('');

        const res = await fetch('http://localhost:5000/api/payments', {
          headers: { 'Authorization': token }
        });
        setPayments(await res.json());
        alert("Payment logged successfully!");
      } else {
        const err = await response.json();
        alert(err.error);
      }
    } catch (error) {
      console.error("Error adding payment:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this payment record?")) {
      return; 
    }

    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:5000/api/payments/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': token }
      });

      if (response.ok) {
        setPayments(payments.filter(payment => payment._id !== id));
        alert("Payment deleted successfully!");
      } else {
        const err = await response.json();
        alert(err.error);
      }
    } catch (error) {
      console.error("Error deleting payment:", error);
    }
  };

  if (loading) {
    return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Loading ledger...</h2>;
  }

  return (
    <div className="payments-container">
      <h1>The Ledger</h1>

      <form className="add-payment-form" onSubmit={handleAddPayment}>
        <h2>Log a New Payment</h2>
        
        <div className="form-group">
          <label>Tenant:</label>
          <select 
            className="form-select" 
            value={selectedTenant} 
            onChange={(e) => setSelectedTenant(e.target.value)}
            required
          >
            <option value=""></option>
            {tenants.map(tenant => (
              <option key={tenant._id} value={tenant._id}>
                {tenant.name} ({tenant.propertyId?.address || "No Property"})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Amount ($):</label>
          <input type="number" className="form-input" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Date:</label>
          <input type="date" className="form-input" value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Method:</label>
          <select className="form-select" value={method} onChange={(e) => setMethod(e.target.value)}>
            <option>Bank Transfer</option>
            <option>Cash</option>
            <option>Check</option>
            <option>Credit Card</option>
          </select>
        </div>

        <div className="form-group">
          <label>Type:</label>
          <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
            <option>Rent</option>
            <option>Late Fee</option>
            <option>Utility</option>
            <option>Deposit</option>
          </select>
        </div>

        <div className="form-group">
          <label>Notes:</label>
          <input type="text" className="form-input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional" />
        </div>

        <button type="submit" className="add-button">Log Payment</button>
      </form>

      <h2>Payment History</h2>
      {payments.length === 0 && <p>No payments logged yet.</p>}
      
      <ul className="payment-list">
        {payments.map((payment) => (
          <li key={payment._id} className="payment-item">
            <div className="payment-info">
              <span className="payment-tenant">
                {payment.tenantId?.name || "Unknown Tenant"}
              </span>
              <span className="payment-meta">
                {new Date(payment.paymentDate).toLocaleDateString()} • {payment.method} • {payment.type}
              </span>
              {payment.notes && <span className="payment-meta">Note: {payment.notes}</span>}
            </div>
            <div className="payment-amount">
              ${payment.amount}
            </div>
            <button onClick={() => handleDelete(payment._id)} className="delete-btn">
                Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Payments
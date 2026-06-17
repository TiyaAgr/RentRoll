import { useState, useEffect } from 'react'
import './Tenants.css'

function Tenants() {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newLeaseStart, setNewLeaseStart] = useState('');
  const [newLeaseEnd, setNewLeaseEnd] = useState('');
  const [newPropertyId, setNewPropertyId] = useState('');

  const [properties, setProperties] = useState([]);

    useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': token };

        const [tenantsRes, propertiesRes] = await Promise.all([
          fetch('http://localhost:5000/api/tenants', { headers }),
          fetch('http://localhost:5000/api/properties', { headers })
        ]);

        setTenants(await tenantsRes.json());
        setProperties(await propertiesRes.json()); 
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddTenant = async (e) => {
    e.preventDefault(); 
    
    try {
      const token = localStorage.getItem('token');

      const response = await fetch('http://localhost:5000/api/tenants', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify({
          name: newName,
          email: newEmail,
          phone: newPhone,
          leaseStart: newLeaseStart,
          leaseEnd: newLeaseEnd,
          propertyId: newPropertyId
        })
      });

      if (response.ok) {
        setNewName('');
        setNewEmail('');
        setNewPhone('');
        setNewLeaseStart('');
        setNewLeaseEnd('');
        setNewPropertyId('');

        const res = await fetch('http://localhost:5000/api/tenants', { 
          headers: { 'Authorization': token } 
        });
        setTenants(await res.json());
        
        alert("Tenant added successfully!");
      } else {
        const err = await response.json();
        alert(err.error);
      }
    } catch (error) {
      console.error("Error adding tenant:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this tenant?")) {
      return; 
    }

    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:5000/api/tenants/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': token }
      });

      if (response.ok) {
        setTenants(tenants.filter(tenant => tenant._id !== id));
        alert("Tenant removed successfully!");
      } else {
        const err = await response.json();
        alert(err.error);
      }
    } catch (error) {
      console.error("Error deleting tenant:", error);
    }
  };

  if (loading) {
    return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Loading your tenants...</h2>;
  }

  return (
    <div className="tenants-container">
      <h1>My Tenants</h1>
      <form className="add-tenant-form" onSubmit={handleAddTenant}>
        <h2>Add New Tenant</h2>
        
        <div className="form-group">
          <label>Full Name:</label>
          <input type="text" className="form-input" value={newName} onChange={(e) => setNewName(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" className="form-input" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input type="text" className="form-input" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Assign to Property:</label>
          <select className="form-select" value={newPropertyId} onChange={(e) => setNewPropertyId(e.target.value)} required>
            <option value=""></option>
            {properties.map(prop => (
              <option key={prop._id} value={prop._id}>{prop.address}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Lease Start:</label>
          <input type="date" className="form-input" value={newLeaseStart} onChange={(e) => setNewLeaseStart(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Lease End:</label>
          <input type="date" className="form-input" value={newLeaseEnd} onChange={(e) => setNewLeaseEnd(e.target.value)} required />
        </div>

        <button type="submit" className="add-button" style={{marginTop: '15px'}}>Add Tenant</button>
      </form>

      {tenants.length === 0 && <p>You don't have any tenants yet.</p>}

      {tenants.map((tenant) => (
        <div key={tenant._id} className="tenant-card">
          <div className="tenant-name">{tenant.name}</div>
          <div className="tenant-details">
            <p>Email: {tenant.email}</p>
            <p>Phone: {tenant.phone}</p>
            <p>Lease: {new Date(tenant.leaseStart).toLocaleDateString()} to {new Date(tenant.leaseEnd).toLocaleDateString()}</p>
          </div>

          {tenant.propertyId && (
            <div className="property-badge">
              Lives at: {tenant.propertyId.address}
            </div>
          )}
          <button onClick={() => handleDelete(tenant._id)} className="delete-btn">
            Remove Tenant
          </button>
        </div>
      ))}
    </div>
  )
}

export default Tenants
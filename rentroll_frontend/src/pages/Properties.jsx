import { useState, useEffect } from 'react'
import './Properties.css'

function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newAddress, setNewAddress] = useState('');
  const [newRent, setNewRent] = useState('');
  const [newDueDay, setNewDueDay] = useState('');

  const fetchProperties = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/properties', {
        method: 'GET',
        headers: { 'Authorization': token }
      });
      const data = await response.json();
      setProperties(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching properties:", error);
      setLoading(false);
    }
  };

  const handleAddProperty = async (e) => {
    e.preventDefault(); 

    try {
      const token = localStorage.getItem('token');

      const response = await fetch('http://localhost:5000/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
        body: JSON.stringify({
          address: newAddress,
          monthlyRent: Number(newRent), 
          rentDueDay: Number(newDueDay)
        })
      });

      if (response.ok) {
        setNewAddress('');
        setNewRent('');
        setNewDueDay('');

        fetchProperties(); 
        alert("Property added successfully!");
      } else {
        const errorData = await response.json();
        alert(errorData.error);
      }
    } catch (error) {
      console.error("Error adding property:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property?")) {
      return; 
    }
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/properties/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': token }
      });

      if (response.ok) {
        setProperties(properties.filter(property => property._id !== id));
        alert("Property deleted!");
      } else {
        const err = await response.json();
        alert(err.error);
      }
    } catch (error) {
      console.error("Error deleting property:", error);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []); 

  if (loading) {
    return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Loading your properties...</h2>;
  }

  return (
    <div className="properties-container">
      <h1>My Properties</h1>

      <form className="add-property-form" onSubmit={handleAddProperty}>
        <h2>Add New Property</h2>
        
        <div className="form-group">
          <label>Address:</label>
          <input 
            type="text" 
            className="form-input"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)} 
            required
          />
        </div>

        <div className="form-group">
          <label>Monthly Rent ($):</label>
          <input 
            type="number" 
            className="form-input"
            value={newRent}
            onChange={(e) => setNewRent(e.target.value)} 
            required
          />
        </div>

        <div className="form-group">
          <label>Rent Due Day (1-31):</label>
          <input 
            type="number" 
            className="form-input"
            value={newDueDay}
            onChange={(e) => setNewDueDay(e.target.value)} 
            min="1" max="31"
            required
          />
        </div>

        <button type="submit" className="add-button">Add Property</button>
      </form>

      {properties.length === 0 && <p>You don't have any properties yet.</p>}

      {properties.map((property) => (
        <div key={property._id} className="property-card">
          <div className="property-address">{property.address}</div>
          <div className="property-details">
            <p>Monthly Rent: ${property.monthlyRent}</p>
            <p>Rent Due Day: {property.rentDueDay}th of the month</p>
          </div>
          <button onClick={() => handleDelete(property._id)} className="delete-btn">
            Delete Property
          </button>
        </div>
      ))}
    </div>
  )
}

export default Properties
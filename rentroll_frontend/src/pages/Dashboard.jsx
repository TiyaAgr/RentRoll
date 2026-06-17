import { useState, useEffect } from 'react'
import './Dashboard.css'

function Dashboard() {
  const [stats, setStats] = useState({ properties: 0, tenants: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': token };

        const [propertiesRes, tenantsRes, paymentsRes] = await Promise.all([
          fetch('http://localhost:5000/api/properties', { headers }),
          fetch('http://localhost:5000/api/tenants', { headers }),
          fetch('http://localhost:5000/api/payments', { headers })
        ]);

        const propertiesData = await propertiesRes.json();
        const tenantsData = await tenantsRes.json();
        const paymentsData = await paymentsRes.json();

        const totalRevenue = paymentsData.reduce((total, payment) => {
          return total + payment.amount;
        }, 0);

        setStats({
          properties: propertiesData.length,
          tenants: tenantsData.length,
          revenue: totalRevenue
        });

        setLoading(false);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Calculating your empire...</h2>;
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Landlord Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Properties</div>
          <div className="stat-value">{stats.properties}</div>
        </div>

        <div className="stat-card purple">
          <div className="stat-label">Active Tenants</div>
          <div className="stat-value">{stats.tenants}</div>
        </div>

        <div className="stat-card green">
          <div className="stat-label">Total Revenue Collected</div>
          <div className="stat-value">${stats.revenue.toLocaleString()}</div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
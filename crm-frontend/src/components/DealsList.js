import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dealService, customerService } from '../services/api';

const DealsList = () => {
  const [deals, setDeals] = useState([]);
  const [customers, setCustomers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      setLoading(true);
      const [dealsResponse, customersResponse] = await Promise.all([
        dealService.getAllDeals(),
        customerService.getAllCustomers()
      ]);
      
      setDeals(dealsResponse.data);
      
      // Create a map of customers for easy lookup
      const customersMap = {};
      customersResponse.data.forEach(customer => {
        customersMap[customer.id] = customer;
      });
      setCustomers(customersMap);
      
      setError(null);
    } catch (err) {
      setError('Failed to fetch deals');
      console.error('Error fetching deals:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this deal?')) {
      try {
        await dealService.deleteDeal(id);
        fetchDeals(); // Refresh the list
      } catch (err) {
        setError('Failed to delete deal');
        console.error('Error deleting deal:', err);
      }
    }
  };

  if (loading) {
    return <div>Loading deals...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <div className="header-actions">
        <h2>Deals Management</h2>
        <Link to="/deals/new" className="btn btn-primary">Add New Deal</Link>
      </div>
      
      {deals.length === 0 ? (
        <p>No deals found. <Link to="/deals/new">Add your first deal</Link></p>
      ) : (
        <div>
          {deals.map(deal => (
            <div key={deal.id} className="customer-card">
              <h3>{deal.name}</h3>
              <p><strong>Customer:</strong> {customers[deal.customerId]?.name || 'Unknown Customer'}</p>
              <p><strong>Value:</strong> ${deal.value.toLocaleString()}</p>
              <p><strong>Stage:</strong> {deal.stage}</p>
              <p><strong>Probability:</strong> {deal.probability}%</p>
              <p><strong>Close Date:</strong> {deal.closeDate || 'Not set'}</p>
              <p><strong>Created:</strong> {deal.createdAt}</p>
              <div>
                <Link to={`/deals/edit/${deal.id}`} className="btn btn-primary">Edit</Link>
                <button onClick={() => handleDelete(deal.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DealsList;
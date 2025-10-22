import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { customerService } from '../services/api';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await customerService.getAllCustomers();
      setCustomers(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch customers');
      console.error('Error fetching customers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await customerService.deleteCustomer(id);
        fetchCustomers(); // Refresh the list
      } catch (err) {
        setError('Failed to delete customer');
        console.error('Error deleting customer:', err);
      }
    }
  };

  if (loading) {
    return <div>Loading customers...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <div className="header-actions">
        <h2>Customer List</h2>
        <div className="add-buttons">
          <Link to="/add" className="btn btn-primary">Add Customer</Link>
          <Link to="/deals/new" className="btn btn-secondary">Add Deal</Link>
          <Link to="/tasks/new" className="btn btn-secondary">Add Task</Link>
          <Link to="/campaigns/new" className="btn btn-secondary">Add Campaign</Link>
          <Link to="/properties/new" className="btn btn-secondary">Add Property</Link>
          <Link to="/reservations/new" className="btn btn-secondary">Add Reservation</Link>
        </div>
      </div>
      
      {customers.length === 0 ? (
        <p>No customers found. <Link to="/add">Add your first customer</Link></p>
      ) : (
        <div>
          {customers.map(customer => (
            <div key={customer.id} className="customer-card">
              <h3>{customer.name}{customer.title && `, ${customer.title}`}</h3>
              <p><strong>Company:</strong> {customer.company} ({customer.industry || 'General'})</p>
              <p><strong>Email:</strong> {customer.email}</p>
              <p><strong>Phone:</strong> {customer.phone}</p>
              <p><strong>Status:</strong> <span className={`status-${customer.status.toLowerCase()}`}>{customer.status}</span></p>
              <p><strong>Source:</strong> {customer.source}</p>
              {customer.website && <p><strong>Website:</strong> <a href={customer.website} target="_blank" rel="noopener noreferrer">{customer.website}</a></p>}
              <p><strong>Created:</strong> {customer.createdAt}</p>
              <div>
                <Link to={`/edit/${customer.id}`} className="btn btn-primary">Edit</Link>
                <button onClick={() => handleDelete(customer.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerList;
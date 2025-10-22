import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { propertyService, customerService } from '../services/api';

const PropertiesList = () => {
  const [properties, setProperties] = useState([]);
  const [customers, setCustomers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const [propertiesResponse, customersResponse] = await Promise.all([
        propertyService.getAllProperties(),
        customerService.getAllCustomers()
      ]);
      
      setProperties(propertiesResponse.data);
      
      // Create a map of customers for easy lookup
      const customersMap = {};
      customersResponse.data.forEach(customer => {
        customersMap[customer.id] = customer;
      });
      setCustomers(customersMap);
      
      setError(null);
    } catch (err) {
      setError('Failed to fetch properties');
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await propertyService.deleteProperty(id);
        fetchProperties(); // Refresh the list
      } catch (err) {
        setError('Failed to delete property');
        console.error('Error deleting property:', err);
      }
    }
  };

  if (loading) {
    return <div>Loading properties...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <div className="header-actions">
        <h2>Property Management</h2>
        <Link to="/properties/new" className="btn btn-primary">Add New Property</Link>
      </div>
      
      {properties.length === 0 ? (
        <p>No properties found. <Link to="/properties/new">Add your first property</Link></p>
      ) : (
        <div>
          {properties.map(property => (
            <div key={property.id} className="customer-card">
              <h3>{property.address}</h3>
              <p><strong>Customer:</strong> {customers[property.customerId]?.name || 'Unknown Customer'}</p>
              <p><strong>Type:</strong> {property.type}</p>
              <p><strong>Price:</strong> ${property.price.toLocaleString()}</p>
              <p><strong>Bedrooms:</strong> {property.bedrooms}</p>
              <p><strong>Bathrooms:</strong> {property.bathrooms}</p>
              <p><strong>Square Feet:</strong> {property.squareFeet.toLocaleString()}</p>
              <p><strong>Status:</strong> <span className={`status-${property.status.toLowerCase()}`}>{property.status}</span></p>
              <p><strong>Listing Date:</strong> {property.listingDate}</p>
              <div>
                <Link to={`/properties/edit/${property.id}`} className="btn btn-primary">Edit</Link>
                <button onClick={() => handleDelete(property.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertiesList;
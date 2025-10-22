import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { propertyService, customerService } from '../services/api';

const PropertyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [formData, setFormData] = useState({
    customerId: '',
    address: '',
    type: 'Residential',
    price: '',
    bedrooms: '',
    bathrooms: '',
    squareFeet: '',
    status: 'Available',
    listingDate: ''
  });
  
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCustomers();
    if (isEditing) {
      fetchProperty();
    } else {
      setLoading(false);
    }
  }, [id]);

  const fetchCustomers = async () => {
    try {
      const response = await customerService.getAllCustomers();
      setCustomers(response.data);
    } catch (err) {
      setError('Failed to fetch customers');
      console.error('Error fetching customers:', err);
    }
  };

  const fetchProperty = async () => {
    try {
      const response = await propertyService.getPropertyById(id);
      setFormData({
        customerId: response.data.customerId || '',
        address: response.data.address || '',
        type: response.data.type || 'Residential',
        price: response.data.price || '',
        bedrooms: response.data.bedrooms || '',
        bathrooms: response.data.bathrooms || '',
        squareFeet: response.data.squareFeet || '',
        status: response.data.status || 'Available',
        listingDate: response.data.listingDate || ''
      });
    } catch (err) {
      setError('Failed to fetch property');
      console.error('Error fetching property:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    
    try {
      const propertyData = {
        ...formData,
        price: parseFloat(formData.price) || 0,
        bedrooms: parseInt(formData.bedrooms) || 0,
        bathrooms: parseInt(formData.bathrooms) || 0,
        squareFeet: parseInt(formData.squareFeet) || 0
      };
      
      if (isEditing) {
        await propertyService.updateProperty(id, propertyData);
      } else {
        await propertyService.createProperty(propertyData);
      }
      
      navigate('/properties');
    } catch (err) {
      setError('Failed to save property');
      console.error('Error saving property:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>{isEditing ? 'Edit Property' : 'Add New Property'}</h2>
      
      {error && <div className="error-message">Error: {error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="customerId">Customer (Owner):</label>
          <select
            id="customerId"
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            required
          >
            <option value="">Select a customer</option>
            {customers.map(customer => (
              <option key={customer.id} value={customer.id}>
                {customer.name} ({customer.company})
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="address">Address:</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="type">Property Type:</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Residential">Residential</option>
            <option value="Single Family Home">Single Family Home</option>
            <option value="Condo">Condo</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Multi-Family">Multi-Family</option>
            <option value="Commercial">Commercial</option>
            <option value="Land">Land</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="price">Price ($):</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="bedrooms">Bedrooms:</label>
          <input
            type="number"
            id="bedrooms"
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            min="0"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="bathrooms">Bathrooms:</label>
          <input
            type="number"
            id="bathrooms"
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            min="0"
            step="0.5"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="squareFeet">Square Feet:</label>
          <input
            type="number"
            id="squareFeet"
            name="squareFeet"
            value={formData.squareFeet}
            onChange={handleChange}
            min="0"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Available">Available</option>
            <option value="Pending">Pending</option>
            <option value="Under Contract">Under Contract</option>
            <option value="Sold">Sold</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="listingDate">Listing Date:</label>
          <input
            type="date"
            id="listingDate"
            name="listingDate"
            value={formData.listingDate}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Save Property'}
          </button>
          <Link to="/properties" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default PropertyForm;
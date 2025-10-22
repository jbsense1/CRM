import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { dealService, customerService } from '../services/api';

const DealForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [formData, setFormData] = useState({
    customerId: '',
    name: '',
    value: '',
    stage: 'Prospecting',
    probability: '',
    closeDate: ''
  });
  
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCustomers();
    if (isEditing) {
      fetchDeal();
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

  const fetchDeal = async () => {
    try {
      const response = await dealService.getDealById(id);
      setFormData({
        customerId: response.data.customerId || '',
        name: response.data.name || '',
        value: response.data.value || '',
        stage: response.data.stage || 'Prospecting',
        probability: response.data.probability || '',
        closeDate: response.data.closeDate || ''
      });
    } catch (err) {
      setError('Failed to fetch deal');
      console.error('Error fetching deal:', err);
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
      const dealData = {
        ...formData,
        value: parseFloat(formData.value) || 0,
        probability: parseInt(formData.probability) || 0
      };
      
      if (isEditing) {
        await dealService.updateDeal(id, dealData);
      } else {
        await dealService.createDeal(dealData);
      }
      
      navigate('/deals');
    } catch (err) {
      setError('Failed to save deal');
      console.error('Error saving deal:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>{isEditing ? 'Edit Deal' : 'Add New Deal'}</h2>
      
      {error && <div className="error-message">Error: {error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="customerId">Customer:</label>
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
          <label htmlFor="name">Deal Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="value">Value ($):</label>
          <input
            type="number"
            id="value"
            name="value"
            value={formData.value}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="stage">Stage:</label>
          <select
            id="stage"
            name="stage"
            value={formData.stage}
            onChange={handleChange}
          >
            <option value="Prospecting">Prospecting</option>
            <option value="Qualification">Qualification</option>
            <option value="Proposal">Proposal</option>
            <option value="Negotiation">Negotiation</option>
            <option value="Closed Won">Closed Won</option>
            <option value="Closed Lost">Closed Lost</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="probability">Probability (%):</label>
          <input
            type="number"
            id="probability"
            name="probability"
            value={formData.probability}
            onChange={handleChange}
            min="0"
            max="100"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="closeDate">Close Date:</label>
          <input
            type="date"
            id="closeDate"
            name="closeDate"
            value={formData.closeDate}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Save Deal'}
          </button>
          <Link to="/deals" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default DealForm;
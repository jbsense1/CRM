import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { campaignService } from '../services/api';

const CampaignForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [formData, setFormData] = useState({
    name: '',
    type: 'Email',
    startDate: '',
    endDate: '',
    budget: '',
    status: 'Planning'
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEditing) {
      fetchCampaign();
    } else {
      setLoading(false);
    }
  }, [id]);

  const fetchCampaign = async () => {
    try {
      const response = await campaignService.getCampaignById(id);
      setFormData({
        name: response.data.name || '',
        type: response.data.type || 'Email',
        startDate: response.data.startDate || '',
        endDate: response.data.endDate || '',
        budget: response.data.budget || '',
        status: response.data.status || 'Planning'
      });
    } catch (err) {
      setError('Failed to fetch campaign');
      console.error('Error fetching campaign:', err);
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
      const campaignData = {
        ...formData,
        budget: parseFloat(formData.budget) || 0
      };
      
      if (isEditing) {
        await campaignService.updateCampaign(id, campaignData);
      } else {
        await campaignService.createCampaign(campaignData);
      }
      
      navigate('/campaigns');
    } catch (err) {
      setError('Failed to save campaign');
      console.error('Error saving campaign:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>{isEditing ? 'Edit Campaign' : 'Add New Campaign'}</h2>
      
      {error && <div className="error-message">Error: {error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Campaign Name:</label>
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
          <label htmlFor="type">Type:</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Email">Email</option>
            <option value="Social Media">Social Media</option>
            <option value="PPC">PPC</option>
            <option value="Content Marketing">Content Marketing</option>
            <option value="Event">Event</option>
            <option value="Direct Mail">Direct Mail</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="startDate">Start Date:</label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="endDate">End Date:</label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="budget">Budget ($):</label>
          <input
            type="number"
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            min="0"
            step="0.01"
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
            <option value="Planning">Planning</option>
            <option value="Active">Active</option>
            <option value="Paused">Paused</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Save Campaign'}
          </button>
          <Link to="/campaigns" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default CampaignForm;
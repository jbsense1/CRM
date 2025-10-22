import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { campaignService } from '../services/api';

const CampaignsList = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const response = await campaignService.getAllCampaigns();
      setCampaigns(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch campaigns');
      console.error('Error fetching campaigns:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      try {
        await campaignService.deleteCampaign(id);
        fetchCampaigns(); // Refresh the list
      } catch (err) {
        setError('Failed to delete campaign');
        console.error('Error deleting campaign:', err);
      }
    }
  };

  if (loading) {
    return <div>Loading campaigns...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <div className="header-actions">
        <h2>Campaign Management</h2>
        <Link to="/campaigns/new" className="btn btn-primary">Add New Campaign</Link>
      </div>
      
      {campaigns.length === 0 ? (
        <p>No campaigns found. <Link to="/campaigns/new">Add your first campaign</Link></p>
      ) : (
        <div>
          {campaigns.map(campaign => (
            <div key={campaign.id} className="customer-card">
              <h3>{campaign.name}</h3>
              <p><strong>Type:</strong> {campaign.type}</p>
              <p><strong>Start Date:</strong> {campaign.startDate || 'Not set'}</p>
              <p><strong>End Date:</strong> {campaign.endDate || 'Not set'}</p>
              <p><strong>Budget:</strong> ${campaign.budget.toLocaleString()}</p>
              <p><strong>Status:</strong> <span className={`status-${campaign.status.toLowerCase()}`}>{campaign.status}</span></p>
              <p><strong>Leads Generated:</strong> {campaign.leadsGenerated}</p>
              <p><strong>Conversions:</strong> {campaign.conversions}</p>
              <div>
                <Link to={`/campaigns/edit/${campaign.id}`} className="btn btn-primary">Edit</Link>
                <button onClick={() => handleDelete(campaign.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CampaignsList;
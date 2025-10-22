import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { customerService, dealService, taskService, campaignService, propertyService, reservationService } from '../services/api';
import './SearchResults.css';

const SearchResults = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState({
    customers: [],
    companies: [],
    deals: [],
    tasks: [],
    campaigns: [],
    properties: [],
    reservations: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const location = useLocation();

  // Extract search term from URL query parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchQuery = params.get('q');
    if (searchQuery) {
      setSearchTerm(searchQuery);
      performSearch(searchQuery);
    }
  }, [location.search]);

  const performSearch = async (term) => {
    if (!term.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Search across all entities
      const [
        customersRes,
        dealsRes,
        tasksRes,
        campaignsRes,
        propertiesRes,
        reservationsRes
      ] = await Promise.all([
        customerService.getAllCustomers(),
        dealService.getAllDeals(),
        taskService.getAllTasks(),
        campaignService.getAllCampaigns(),
        propertyService.getAllProperties(),
        reservationService.getAllReservations()
      ]);
      
      // Filter results based on search term
      const filteredCustomers = customersRes.data.filter(customer =>
        customer.name.toLowerCase().includes(term.toLowerCase()) ||
        customer.company?.toLowerCase().includes(term.toLowerCase()) ||
        customer.email?.toLowerCase().includes(term.toLowerCase())
      );
      
      const filteredDeals = dealsRes.data.filter(deal =>
        deal.name.toLowerCase().includes(term.toLowerCase()) ||
        deal.stage?.toLowerCase().includes(term.toLowerCase())
      );
      
      const filteredTasks = tasksRes.data.filter(task =>
        task.title.toLowerCase().includes(term.toLowerCase()) ||
        task.description?.toLowerCase().includes(term.toLowerCase())
      );
      
      const filteredCampaigns = campaignsRes.data.filter(campaign =>
        campaign.name.toLowerCase().includes(term.toLowerCase()) ||
        campaign.type?.toLowerCase().includes(term.toLowerCase())
      );
      
      const filteredProperties = propertiesRes.data.filter(property =>
        property.address?.toLowerCase().includes(term.toLowerCase()) ||
        property.type?.toLowerCase().includes(term.toLowerCase())
      );
      
      const filteredReservations = reservationsRes.data.filter(reservation =>
        reservation.date?.toLowerCase().includes(term.toLowerCase()) ||
        reservation.status?.toLowerCase().includes(term.toLowerCase())
      );
      
      // Extract unique companies
      const companies = [...new Set(filteredCustomers.map(c => c.company).filter(Boolean))];
      
      setResults({
        customers: filteredCustomers,
        companies,
        deals: filteredDeals,
        tasks: filteredTasks,
        campaigns: filteredCampaigns,
        properties: filteredProperties,
        reservations: filteredReservations
      });
    } catch (err) {
      setError('Failed to perform search');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      performSearch(searchTerm);
    }
  };

  if (loading) {
    return <div className="search-results">Searching...</div>;
  }

  if (error) {
    return <div className="search-results error">Error: {error}</div>;
  }

  return (
    <div className="search-results">
      <h2>Search Results</h2>
      
      <form onSubmit={handleSearch} className="search-form-inline">
        <input
          type="text"
          placeholder="Search across all CRM data..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input-inline"
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>
      
      {searchTerm && (
        <div className="search-summary">
          <p>Search results for: <strong>"{searchTerm}"</strong></p>
        </div>
      )}
      
      {/* Companies */}
      <div className="results-section">
        <h3>Companies ({results.companies.length})</h3>
        {results.companies.length > 0 ? (
          <div className="results-grid">
            {results.companies.map((company, index) => (
              <div key={index} className="result-card company-card">
                <h4>{company}</h4>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No companies found</p>
        )}
      </div>
      
      {/* Customers */}
      <div className="results-section">
        <h3>Customers ({results.customers.length})</h3>
        {results.customers.length > 0 ? (
          <div className="results-grid">
            {results.customers.map((customer) => (
              <div key={customer.id} className="result-card customer-card">
                <h4>{customer.name}</h4>
                <p>{customer.company}</p>
                <p>{customer.email}</p>
                <p className="status-{customer.status.toLowerCase()}">{customer.status}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No customers found</p>
        )}
      </div>
      
      {/* Deals */}
      <div className="results-section">
        <h3>Deals ({results.deals.length})</h3>
        {results.deals.length > 0 ? (
          <div className="results-grid">
            {results.deals.map((deal) => (
              <div key={deal.id} className="result-card deal-card">
                <h4>{deal.name}</h4>
                <p>Value: ${deal.value?.toLocaleString()}</p>
                <p>Stage: {deal.stage}</p>
                <p>Probability: {deal.probability}%</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No deals found</p>
        )}
      </div>
      
      {/* Tasks */}
      <div className="results-section">
        <h3>Tasks ({results.tasks.length})</h3>
        {results.tasks.length > 0 ? (
          <div className="results-grid">
            {results.tasks.map((task) => (
              <div key={task.id} className="result-card task-card">
                <h4>{task.title}</h4>
                <p>Due: {task.dueDate}</p>
                <p>Priority: {task.priority}</p>
                <p className="status-{task.status.toLowerCase()}">{task.status}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No tasks found</p>
        )}
      </div>
      
      {/* Campaigns */}
      <div className="results-section">
        <h3>Campaigns ({results.campaigns.length})</h3>
        {results.campaigns.length > 0 ? (
          <div className="results-grid">
            {results.campaigns.map((campaign) => (
              <div key={campaign.id} className="result-card campaign-card">
                <h4>{campaign.name}</h4>
                <p>Type: {campaign.type}</p>
                <p>Status: {campaign.status}</p>
                <p>Budget: ${campaign.budget?.toLocaleString()}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No campaigns found</p>
        )}
      </div>
      
      {/* Properties */}
      <div className="results-section">
        <h3>Properties ({results.properties.length})</h3>
        {results.properties.length > 0 ? (
          <div className="results-grid">
            {results.properties.map((property) => (
              <div key={property.id} className="result-card property-card">
                <h4>{property.address}</h4>
                <p>Type: {property.type}</p>
                <p>Price: ${property.price?.toLocaleString()}</p>
                <p>Status: {property.status}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No properties found</p>
        )}
      </div>
      
      {/* Reservations */}
      <div className="results-section">
        <h3>Reservations ({results.reservations.length})</h3>
        {results.reservations.length > 0 ? (
          <div className="results-grid">
            {results.reservations.map((reservation) => (
              <div key={reservation.id} className="result-card reservation-card">
                <h4>Reservation on {reservation.date}</h4>
                <p>Time: {reservation.time}</p>
                <p>Party: {reservation.partySize} people</p>
                <p className="status-{reservation.status.toLowerCase()}">{reservation.status}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No reservations found</p>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
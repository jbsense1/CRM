import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { customerService } from '../services/api';

const CompaniesOverview = () => {
  const [companies, setCompanies] = useState([]);
  const [allCustomers, setAllCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();

  // Extract search term from URL query parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchQuery = params.get('search');
    if (searchQuery) {
      setSearchTerm(searchQuery);
    }
  }, [location.search]);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const customersResponse = await customerService.getAllCustomers();
      setAllCustomers(customersResponse.data);
      
      // Extract unique companies from customers
      const companyMap = {};
      customersResponse.data.forEach(customer => {
        if (customer.company) {
          if (!companyMap[customer.company]) {
            companyMap[customer.company] = {
              name: customer.company,
              industry: customer.industry || 'General',
              customers: [],
              properties: [],
              reservations: []
            };
          }
          companyMap[customer.company].customers.push(customer);
        }
      });
      
      // Convert to array
      const companiesArray = Object.values(companyMap);
      setCompanies(companiesArray);
      setError(null);
    } catch (err) {
      setError('Failed to fetch data');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter companies based on search term
  const filteredCompanies = companies.filter(company => 
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.customers.some(customer => 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  if (loading) {
    return <div>Loading companies overview...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Companies Overview</h2>
      
      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search companies, industries, or customer names..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      {/* Summary Stats */}
      <div className="stats-container">
        <div className="stat-card">
          <h3>{companies.length}</h3>
          <p>Total Companies</p>
        </div>
        <div className="stat-card">
          <h3>{allCustomers.length}</h3>
          <p>Total Customers</p>
        </div>
      </div>
      
      {/* Companies List */}
      {filteredCompanies.length === 0 ? (
        <p>No companies found matching your search.</p>
      ) : (
        <div>
          {filteredCompanies.map((company, index) => (
            <div key={index} className="company-card">
              <div className="company-header">
                <h3>{company.name}</h3>
                <span className="industry-tag">{company.industry}</span>
              </div>
              
              <div className="company-details">
                <div className="detail-section">
                  <h4>Customers ({company.customers.length})</h4>
                  <ul>
                    {company.customers.slice(0, 3).map((customer, idx) => (
                      <li key={idx}>{customer.name} - {customer.title || 'N/A'}</li>
                    ))}
                    {company.customers.length > 3 && (
                      <li>+ {company.customers.length - 3} more customers</li>
                    )}
                  </ul>
                </div>
                
                <div className="detail-section">
                  <h4>Contact Info</h4>
                  <p>
                    {company.customers[0]?.email && (
                      <span>Email: {company.customers[0].email}</span>
                    )}
                  </p>
                  <p>
                    {company.customers[0]?.phone && (
                      <span>Phone: {company.customers[0].phone}</span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompaniesOverview;
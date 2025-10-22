import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import DealsList from './components/DealsList';
import TasksList from './components/TasksList';
import CampaignsList from './components/CampaignsList';
import PropertiesList from './components/PropertiesList';
import ReservationsList from './components/ReservationsList';
import CompaniesOverview from './components/CompaniesOverview';
import SearchResults from './components/SearchResults';
import DealForm from './components/DealForm';
import TaskForm from './components/TaskForm';
import CampaignForm from './components/CampaignForm';
import PropertyForm from './components/PropertyForm';
import ReservationForm from './components/ReservationForm';
import './App.css';

// Search Component
const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Navigate to search results page with query parameter
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchTerm('');
    }
  };

  return (
    <form className="search-form" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search companies, customers, properties..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="navbar-search-input"
      />
      <button type="submit" className="search-button">
        🔍
      </button>
    </form>
  );
};

function App() {
  return (
    <Router future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }}>
      <div className="App">
        <header className="App-header">
          <h1>Advanced CRM System</h1>
          <div className="navbar-container">
            <nav>
              <ul>
                <li><Link to="/">Customers</Link></li>
                <li><Link to="/companies">Companies</Link></li>
                <li><Link to="/deals">Deals</Link></li>
                <li><Link to="/tasks">Tasks</Link></li>
                <li><Link to="/campaigns">Campaigns</Link></li>
                <li><Link to="/properties">Properties</Link></li>
                <li><Link to="/reservations">Reservations</Link></li>
                <li><Link to="/analytics">Analytics</Link></li>
                <li><Link to="/add">Add Customer</Link></li>
              </ul>
            </nav>
            <SearchBar />
          </div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<CustomerList />} />
            <Route path="/companies" element={<CompaniesOverview />} />
            <Route path="/deals" element={<DealsList />} />
            <Route path="/tasks" element={<TasksList />} />
            <Route path="/campaigns" element={<CampaignsList />} />
            <Route path="/properties" element={<PropertiesList />} />
            <Route path="/reservations" element={<ReservationsList />} />
            <Route path="/analytics" element={<AnalyticsDashboard />} />
            <Route path="/add" element={<CustomerForm />} />
            <Route path="/edit/:id" element={<CustomerForm />} />
            <Route path="/search" element={<SearchResults />} />
            {/* Routes for adding/editing entities */}
            <Route path="/deals/new" element={<DealForm />} />
            <Route path="/deals/edit/:id" element={<DealForm />} />
            <Route path="/tasks/new" element={<TaskForm />} />
            <Route path="/tasks/edit/:id" element={<TaskForm />} />
            <Route path="/campaigns/new" element={<CampaignForm />} />
            <Route path="/campaigns/edit/:id" element={<CampaignForm />} />
            <Route path="/properties/new" element={<PropertyForm />} />
            <Route path="/properties/edit/:id" element={<PropertyForm />} />
            <Route path="/reservations/new" element={<ReservationForm />} />
            <Route path="/reservations/edit/:id" element={<ReservationForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
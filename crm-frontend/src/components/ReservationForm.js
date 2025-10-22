import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { reservationService, customerService } from '../services/api';

const ReservationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [formData, setFormData] = useState({
    customerId: '',
    date: '',
    time: '',
    partySize: '2',
    table: '',
    specialRequests: '',
    status: 'Pending'
  });
  
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCustomers();
    if (isEditing) {
      fetchReservation();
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

  const fetchReservation = async () => {
    try {
      const response = await reservationService.getReservationById(id);
      setFormData({
        customerId: response.data.customerId || '',
        date: response.data.date || '',
        time: response.data.time || '',
        partySize: response.data.partySize || '2',
        table: response.data.table || '',
        specialRequests: response.data.specialRequests || '',
        status: response.data.status || 'Pending'
      });
    } catch (err) {
      setError('Failed to fetch reservation');
      console.error('Error fetching reservation:', err);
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
      const reservationData = {
        ...formData,
        partySize: parseInt(formData.partySize) || 2
      };
      
      if (isEditing) {
        await reservationService.updateReservation(id, reservationData);
      } else {
        await reservationService.createReservation(reservationData);
      }
      
      navigate('/reservations');
    } catch (err) {
      setError('Failed to save reservation');
      console.error('Error saving reservation:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>{isEditing ? 'Edit Reservation' : 'Add New Reservation'}</h2>
      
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
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="time">Time:</label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="partySize">Party Size:</label>
          <input
            type="number"
            id="partySize"
            name="partySize"
            value={formData.partySize}
            onChange={handleChange}
            min="1"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="table">Table:</label>
          <input
            type="text"
            id="table"
            name="table"
            value={formData.table}
            onChange={handleChange}
            placeholder="VIP Corner, Patio, etc."
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="specialRequests">Special Requests:</label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            rows="3"
            placeholder="Window seat, birthday celebration, dietary restrictions, etc."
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
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Seated">Seated</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="No Show">No Show</option>
          </select>
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Save Reservation'}
          </button>
          <Link to="/reservations" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default ReservationForm;
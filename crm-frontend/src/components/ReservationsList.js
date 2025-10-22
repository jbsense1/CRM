import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { reservationService, customerService } from '../services/api';

const ReservationsList = () => {
  const [reservations, setReservations] = useState([]);
  const [customers, setCustomers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const [reservationsResponse, customersResponse] = await Promise.all([
        reservationService.getAllReservations(),
        customerService.getAllCustomers()
      ]);
      
      setReservations(reservationsResponse.data);
      
      // Create a map of customers for easy lookup
      const customersMap = {};
      customersResponse.data.forEach(customer => {
        customersMap[customer.id] = customer;
      });
      setCustomers(customersMap);
      
      setError(null);
    } catch (err) {
      setError('Failed to fetch reservations');
      console.error('Error fetching reservations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this reservation?')) {
      try {
        await reservationService.deleteReservation(id);
        fetchReservations(); // Refresh the list
      } catch (err) {
        setError('Failed to delete reservation');
        console.error('Error deleting reservation:', err);
      }
    }
  };

  if (loading) {
    return <div>Loading reservations...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <div className="header-actions">
        <h2>Reservation Management</h2>
        <Link to="/reservations/new" className="btn btn-primary">Add New Reservation</Link>
      </div>
      
      {reservations.length === 0 ? (
        <p>No reservations found. <Link to="/reservations/new">Add your first reservation</Link></p>
      ) : (
        <div>
          {reservations.map(reservation => (
            <div key={reservation.id} className="customer-card">
              <h3>Reservation for {reservation.date} at {reservation.time}</h3>
              <p><strong>Customer:</strong> {customers[reservation.customerId]?.name || 'Unknown Customer'}</p>
              <p><strong>Party Size:</strong> {reservation.partySize}</p>
              <p><strong>Table:</strong> {reservation.table || 'Not assigned'}</p>
              <p><strong>Special Requests:</strong> {reservation.specialRequests || 'None'}</p>
              <p><strong>Status:</strong> <span className={`status-${reservation.status.toLowerCase()}`}>{reservation.status}</span></p>
              <div>
                <Link to={`/reservations/edit/${reservation.id}`} className="btn btn-primary">Edit</Link>
                <button onClick={() => handleDelete(reservation.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReservationsList;
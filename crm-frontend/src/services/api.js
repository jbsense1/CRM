import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const customerService = {
  getAllCustomers: () => api.get('/customers'),
  getCustomerById: (id) => api.get(`/customers/${id}`),
  createCustomer: (customer) => api.post('/customers', customer),
  updateCustomer: (id, customer) => api.put(`/customers/${id}`, customer),
  deleteCustomer: (id) => api.delete(`/customers/${id}`),
};

export const interactionService = {
  getAllInteractions: () => api.get('/interactions'),
  getCustomerInteractions: (customerId) => api.get(`/customers/${customerId}/interactions`),
  createInteraction: (interaction) => api.post('/interactions', interaction),
};

export const dealService = {
  getAllDeals: () => api.get('/deals'),
  getDealById: (id) => api.get(`/deals/${id}`),
  createDeal: (deal) => api.post('/deals', deal),
  updateDeal: (id, deal) => api.put(`/deals/${id}`, deal),
  deleteDeal: (id) => api.delete(`/deals/${id}`),
};

export const taskService = {
  getAllTasks: () => api.get('/tasks'),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  createTask: (task) => api.post('/tasks', task),
  updateTask: (id, task) => api.put(`/tasks/${id}`, task),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

export const campaignService = {
  getAllCampaigns: () => api.get('/campaigns'),
  getCampaignById: (id) => api.get(`/campaigns/${id}`),
  createCampaign: (campaign) => api.post('/campaigns', campaign),
  updateCampaign: (id, campaign) => api.put(`/campaigns/${id}`, campaign),
  deleteCampaign: (id) => api.delete(`/campaigns/${id}`),
};

export const propertyService = {
  getAllProperties: () => api.get('/properties'),
  getPropertyById: (id) => api.get(`/properties/${id}`),
  createProperty: (property) => api.post('/properties', property),
  updateProperty: (id, property) => api.put(`/properties/${id}`, property),
  deleteProperty: (id) => api.delete(`/properties/${id}`),
};

export const reservationService = {
  getAllReservations: () => api.get('/reservations'),
  getReservationById: (id) => api.get(`/reservations/${id}`),
  createReservation: (reservation) => api.post('/reservations', reservation),
  updateReservation: (id, reservation) => api.put(`/reservations/${id}`, reservation),
  deleteReservation: (id) => api.delete(`/reservations/${id}`),
};

export const analyticsService = {
  getAnalyticsData: () => api.get('/analytics'),
};

export default api;
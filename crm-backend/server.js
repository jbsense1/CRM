const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const { 
  customerService, 
  interactionService, 
  dealService, 
  taskService, 
  campaignService, 
  propertyService, 
  reservationService, 
  analyticsService 
} = require('./services/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes

// Get all customers
app.get('/api/customers', async (req, res) => {
  try {
    const customers = await customerService.getAllCustomers();
    res.json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ message: 'Failed to fetch customers' });
  }
});

// Get customer by ID
app.get('/api/customers/:id', async (req, res) => {
  try {
    const customer = await customerService.getCustomerById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({ message: 'Failed to fetch customer' });
  }
});

// Create new customer
app.post('/api/customers', async (req, res) => {
  try {
    const customerData = {
      ...req.body,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const newCustomer = await customerService.createCustomer(customerData);
    res.status(201).json(newCustomer);
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ message: 'Failed to create customer' });
  }
});

// Update customer
app.put('/api/customers/:id', async (req, res) => {
  try {
    const updatedCustomer = await customerService.updateCustomer(req.params.id, {
      ...req.body,
      updatedAt: new Date().toISOString()
    });
    res.json(updatedCustomer);
  } catch (error) {
    console.error('Error updating customer:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.status(500).json({ message: 'Failed to update customer' });
  }
});

// Delete customer
app.delete('/api/customers/:id', async (req, res) => {
  try {
    await customerService.deleteCustomer(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting customer:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.status(500).json({ message: 'Failed to delete customer' });
  }
});

// Get all interactions
app.get('/api/interactions', async (req, res) => {
  try {
    const interactions = await interactionService.getAllInteractions();
    res.json(interactions);
  } catch (error) {
    console.error('Error fetching interactions:', error);
    res.status(500).json({ message: 'Failed to fetch interactions' });
  }
});

// Get interactions for a customer
app.get('/api/customers/:id/interactions', async (req, res) => {
  try {
    const interactions = await interactionService.getCustomerInteractions(req.params.id);
    res.json(interactions);
  } catch (error) {
    console.error('Error fetching customer interactions:', error);
    res.status(500).json({ message: 'Failed to fetch customer interactions' });
  }
});

// Add interaction
app.post('/api/interactions', async (req, res) => {
  try {
    const interactionData = {
      ...req.body,
      id: uuidv4(),
      date: req.body.date || new Date().toISOString()
    };
    
    const newInteraction = await interactionService.createInteraction(interactionData);
    res.status(201).json(newInteraction);
  } catch (error) {
    console.error('Error creating interaction:', error);
    res.status(500).json({ message: 'Failed to create interaction' });
  }
});

// Get all deals
app.get('/api/deals', async (req, res) => {
  try {
    const deals = await dealService.getAllDeals();
    res.json(deals);
  } catch (error) {
    console.error('Error fetching deals:', error);
    res.status(500).json({ message: 'Failed to fetch deals' });
  }
});

// Get deal by ID
app.get('/api/deals/:id', async (req, res) => {
  try {
    const deal = await dealService.getDealById(req.params.id);
    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.json(deal);
  } catch (error) {
    console.error('Error fetching deal:', error);
    res.status(500).json({ message: 'Failed to fetch deal' });
  }
});

// Create new deal
app.post('/api/deals', async (req, res) => {
  try {
    const dealData = {
      ...req.body,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const newDeal = await dealService.createDeal(dealData);
    res.status(201).json(newDeal);
  } catch (error) {
    console.error('Error creating deal:', error);
    res.status(500).json({ message: 'Failed to create deal' });
  }
});

// Update deal
app.put('/api/deals/:id', async (req, res) => {
  try {
    const updatedDeal = await dealService.updateDeal(req.params.id, {
      ...req.body,
      updatedAt: new Date().toISOString()
    });
    res.json(updatedDeal);
  } catch (error) {
    console.error('Error updating deal:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.status(500).json({ message: 'Failed to update deal' });
  }
});

// Delete deal
app.delete('/api/deals/:id', async (req, res) => {
  try {
    await dealService.deleteDeal(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting deal:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.status(500).json({ message: 'Failed to delete deal' });
  }
});

// Get all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
});

// Get task by ID
app.get('/api/tasks/:id', async (req, res) => {
  try {
    const task = await taskService.getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ message: 'Failed to fetch task' });
  }
});

// Create new task
app.post('/api/tasks', async (req, res) => {
  try {
    const taskData = {
      ...req.body,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    };
    
    const newTask = await taskService.createTask(taskData);
    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ message: 'Failed to create task' });
  }
});

// Update task
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const updatedTask = await taskService.updateTask(req.params.id, req.body);
    res.json(updatedTask);
  } catch (error) {
    console.error('Error updating task:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(500).json({ message: 'Failed to update task' });
  }
});

// Delete task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await taskService.deleteTask(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting task:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(500).json({ message: 'Failed to delete task' });
  }
});

// Get all campaigns
app.get('/api/campaigns', async (req, res) => {
  try {
    const campaigns = await campaignService.getAllCampaigns();
    res.json(campaigns);
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    res.status(500).json({ message: 'Failed to fetch campaigns' });
  }
});

// Get campaign by ID
app.get('/api/campaigns/:id', async (req, res) => {
  try {
    const campaign = await campaignService.getCampaignById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ message: 'Campaign not found' });
    }
    res.json(campaign);
  } catch (error) {
    console.error('Error fetching campaign:', error);
    res.status(500).json({ message: 'Failed to fetch campaign' });
  }
});

// Create new campaign
app.post('/api/campaigns', async (req, res) => {
  try {
    const campaignData = {
      ...req.body,
      id: uuidv4()
    };
    
    const newCampaign = await campaignService.createCampaign(campaignData);
    res.status(201).json(newCampaign);
  } catch (error) {
    console.error('Error creating campaign:', error);
    res.status(500).json({ message: 'Failed to create campaign' });
  }
});

// Update campaign
app.put('/api/campaigns/:id', async (req, res) => {
  try {
    const updatedCampaign = await campaignService.updateCampaign(req.params.id, req.body);
    res.json(updatedCampaign);
  } catch (error) {
    console.error('Error updating campaign:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Campaign not found' });
    }
    res.status(500).json({ message: 'Failed to update campaign' });
  }
});

// Delete campaign
app.delete('/api/campaigns/:id', async (req, res) => {
  try {
    await campaignService.deleteCampaign(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting campaign:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Campaign not found' });
    }
    res.status(500).json({ message: 'Failed to delete campaign' });
  }
});

// Properties routes

// Get all properties
app.get('/api/properties', async (req, res) => {
  try {
    const properties = await propertyService.getAllProperties();
    res.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ message: 'Failed to fetch properties' });
  }
});

// Get property by ID
app.get('/api/properties/:id', async (req, res) => {
  try {
    const property = await propertyService.getPropertyById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (error) {
    console.error('Error fetching property:', error);
    res.status(500).json({ message: 'Failed to fetch property' });
  }
});

// Create new property
app.post('/api/properties', async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      id: uuidv4(),
      listingDate: req.body.listingDate || new Date().toISOString()
    };
    
    const newProperty = await propertyService.createProperty(propertyData);
    res.status(201).json(newProperty);
  } catch (error) {
    console.error('Error creating property:', error);
    res.status(500).json({ message: 'Failed to create property' });
  }
});

// Update property
app.put('/api/properties/:id', async (req, res) => {
  try {
    const updatedProperty = await propertyService.updateProperty(req.params.id, req.body);
    res.json(updatedProperty);
  } catch (error) {
    console.error('Error updating property:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(500).json({ message: 'Failed to update property' });
  }
});

// Delete property
app.delete('/api/properties/:id', async (req, res) => {
  try {
    await propertyService.deleteProperty(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting property:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(500).json({ message: 'Failed to delete property' });
  }
});

// Reservations routes

// Get all reservations
app.get('/api/reservations', async (req, res) => {
  try {
    const reservations = await reservationService.getAllReservations();
    res.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({ message: 'Failed to fetch reservations' });
  }
});

// Get reservation by ID
app.get('/api/reservations/:id', async (req, res) => {
  try {
    const reservation = await reservationService.getReservationById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }
    res.json(reservation);
  } catch (error) {
    console.error('Error fetching reservation:', error);
    res.status(500).json({ message: 'Failed to fetch reservation' });
  }
});

// Create new reservation
app.post('/api/reservations', async (req, res) => {
  try {
    const reservationData = {
      ...req.body,
      id: uuidv4()
    };
    
    const newReservation = await reservationService.createReservation(reservationData);
    res.status(201).json(newReservation);
  } catch (error) {
    console.error('Error creating reservation:', error);
    res.status(500).json({ message: 'Failed to create reservation' });
  }
});

// Update reservation
app.put('/api/reservations/:id', async (req, res) => {
  try {
    const updatedReservation = await reservationService.updateReservation(req.params.id, req.body);
    res.json(updatedReservation);
  } catch (error) {
    console.error('Error updating reservation:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Reservation not found' });
    }
    res.status(500).json({ message: 'Failed to update reservation' });
  }
});

// Delete reservation
app.delete('/api/reservations/:id', async (req, res) => {
  try {
    await reservationService.deleteReservation(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting reservation:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Reservation not found' });
    }
    res.status(500).json({ message: 'Failed to delete reservation' });
  }
});

// Enhanced analytics data
app.get('/api/analytics', async (req, res) => {
  try {
    const analyticsData = await analyticsService.getAnalyticsData();
    res.json(analyticsData);
  } catch (error) {
    console.error('Error fetching analytics data:', error);
    res.status(500).json({ message: 'Failed to fetch analytics data' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
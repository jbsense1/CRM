const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory data storage (in a real app, you would use a database)
let customers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '123-456-7890',
    company: 'Tech Corp',
    title: 'CTO',
    address: '123 Tech Street, San Francisco, CA',
    status: 'Active',
    source: 'Website',
    createdAt: '2023-01-15',
    updatedAt: '2023-01-15'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '098-765-4321',
    company: 'Innovate Inc',
    title: 'Marketing Director',
    address: '456 Innovation Ave, New York, NY',
    status: 'Pending',
    source: 'Referral',
    createdAt: '2023-02-20',
    updatedAt: '2023-02-20'
  },
  {
    id: '3',
    name: 'Robert Johnson',
    email: 'robert@example.com',
    phone: '555-123-4567',
    company: 'Global Solutions',
    title: 'CEO',
    address: '789 Global Blvd, Chicago, IL',
    status: 'Active',
    source: 'Conference',
    createdAt: '2023-03-10',
    updatedAt: '2023-03-10'
  }
];

let interactions = [
  {
    id: '1',
    customerId: '1',
    type: 'Email',
    subject: 'Follow-up on proposal',
    notes: 'Sent proposal for software development project. Awaiting feedback.',
    date: '2023-06-15',
    duration: 0,
    outcome: 'Follow-up scheduled'
  },
  {
    id: '2',
    customerId: '1',
    type: 'Call',
    subject: 'Contract discussion',
    notes: 'Discussed contract terms and pricing. Customer interested in enterprise package.',
    date: '2023-06-20',
    duration: 35,
    outcome: 'Proposal accepted'
  },
  {
    id: '3',
    customerId: '2',
    type: 'Meeting',
    subject: 'Product demonstration',
    notes: 'Demonstrated core features to marketing team. Scheduled follow-up for next week.',
    date: '2023-07-01',
    duration: 60,
    outcome: 'Demo successful'
  }
];

// Additional CRM data structures
let deals = [
  {
    id: '1',
    customerId: '1',
    name: 'Software Development Project',
    value: 50000,
    stage: 'Negotiation',
    probability: 75,
    closeDate: '2023-08-15',
    createdAt: '2023-06-10',
    updatedAt: '2023-06-20'
  },
  {
    id: '2',
    customerId: '2',
    name: 'Marketing Platform License',
    value: 25000,
    stage: 'Proposal',
    probability: 50,
    closeDate: '2023-09-01',
    createdAt: '2023-07-01',
    updatedAt: '2023-07-01'
  }
];

let tasks = [
  {
    id: '1',
    customerId: '1',
    title: 'Follow up on proposal',
    description: 'Call John to discuss proposal feedback',
    dueDate: '2023-06-25',
    priority: 'High',
    status: 'Pending',
    assignedTo: 'Sales Team',
    createdAt: '2023-06-15'
  },
  {
    id: '2',
    customerId: '2',
    title: 'Schedule product demo',
    description: 'Set up follow-up demo with Jane\'s team',
    dueDate: '2023-07-08',
    priority: 'Medium',
    status: 'Pending',
    assignedTo: 'Sales Team',
    createdAt: '2023-07-01'
  }
];

let campaigns = [
  {
    id: '1',
    name: 'Summer Marketing Campaign',
    type: 'Email',
    startDate: '2023-06-01',
    endDate: '2023-08-31',
    budget: 5000,
    status: 'Active',
    leadsGenerated: 45,
    conversions: 12
  }
];

// Industry-specific data structures
let properties = [
  {
    id: '1',
    customerId: '1',
    address: '123 Main St, Anytown, ST 12345',
    type: 'Single Family Home',
    price: 350000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2500,
    status: 'For Sale',
    listingDate: '2023-05-01'
  }
];

let restaurantReservations = [
  {
    id: '1',
    customerId: '2',
    date: '2023-07-15',
    time: '19:00',
    partySize: 4,
    table: 'VIP Corner',
    specialRequests: 'Window seat preferred',
    status: 'Confirmed'
  }
];

// Routes

// Get all customers
app.get('/api/customers', (req, res) => {
  res.json(customers);
});

// Get customer by ID
app.get('/api/customers/:id', (req, res) => {
  const customer = customers.find(c => c.id === req.params.id);
  if (!customer) {
    return res.status(404).json({ message: 'Customer not found' });
  }
  res.json(customer);
});

// Create new customer
app.post('/api/customers', (req, res) => {
  const { name, email, phone, company, title, address, status, source, industry, website, notes } = req.body;
  const newCustomer = {
    id: uuidv4(),
    name,
    email,
    phone,
    company,
    title: title || '',
    address: address || '',
    industry: industry || 'General',
    website: website || '',
    notes: notes || '',
    status: status || 'Lead',
    source: source || 'Manual',
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0]
  };
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

// Update customer
app.put('/api/customers/:id', (req, res) => {
  const customerIndex = customers.findIndex(c => c.id === req.params.id);
  if (customerIndex === -1) {
    return res.status(404).json({ message: 'Customer not found' });
  }
  
  const { name, email, phone, company, title, address, status, source, industry, website, notes } = req.body;
  customers[customerIndex] = {
    ...customers[customerIndex],
    name,
    email,
    phone,
    company,
    title,
    address,
    industry,
    website,
    notes,
    status,
    source,
    updatedAt: new Date().toISOString().split('T')[0]
  };
  
  res.json(customers[customerIndex]);
});

// Delete customer
app.delete('/api/customers/:id', (req, res) => {
  const customerIndex = customers.findIndex(c => c.id === req.params.id);
  if (customerIndex === -1) {
    return res.status(404).json({ message: 'Customer not found' });
  }
  
  customers.splice(customerIndex, 1);
  res.status(204).send();
});

// Get all interactions
app.get('/api/interactions', (req, res) => {
  res.json(interactions);
});

// Get interactions for a customer
app.get('/api/customers/:id/interactions', (req, res) => {
  const customerInteractions = interactions.filter(i => i.customerId === req.params.id);
  res.json(customerInteractions);
});

// Add interaction
app.post('/api/interactions', (req, res) => {
  const { customerId, type, notes, date } = req.body;
  const newInteraction = {
    id: uuidv4(),
    customerId,
    type,
    notes,
    date: date || new Date().toISOString().split('T')[0]
  };
  interactions.push(newInteraction);
  res.status(201).json(newInteraction);
});

// Get all deals
app.get('/api/deals', (req, res) => {
  res.json(deals);
});

// Get deal by ID
app.get('/api/deals/:id', (req, res) => {
  const deal = deals.find(d => d.id === req.params.id);
  if (!deal) {
    return res.status(404).json({ message: 'Deal not found' });
  }
  res.json(deal);
});

// Create new deal
app.post('/api/deals', (req, res) => {
  const { customerId, name, value, stage, probability, closeDate } = req.body;
  const newDeal = {
    id: uuidv4(),
    customerId,
    name,
    value: parseFloat(value) || 0,
    stage: stage || 'Prospecting',
    probability: parseInt(probability) || 0,
    closeDate: closeDate || '',
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0]
  };
  deals.push(newDeal);
  res.status(201).json(newDeal);
});

// Update deal
app.put('/api/deals/:id', (req, res) => {
  const dealIndex = deals.findIndex(d => d.id === req.params.id);
  if (dealIndex === -1) {
    return res.status(404).json({ message: 'Deal not found' });
  }
  
  const { customerId, name, value, stage, probability, closeDate } = req.body;
  deals[dealIndex] = {
    ...deals[dealIndex],
    customerId,
    name,
    value: parseFloat(value) || 0,
    stage,
    probability: parseInt(probability) || 0,
    closeDate,
    updatedAt: new Date().toISOString().split('T')[0]
  };
  
  res.json(deals[dealIndex]);
});

// Delete deal
app.delete('/api/deals/:id', (req, res) => {
  const dealIndex = deals.findIndex(d => d.id === req.params.id);
  if (dealIndex === -1) {
    return res.status(404).json({ message: 'Deal not found' });
  }
  
  deals.splice(dealIndex, 1);
  res.status(204).send();
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Get task by ID
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(task);
});

// Create new task
app.post('/api/tasks', (req, res) => {
  const { customerId, title, description, dueDate, priority, assignedTo } = req.body;
  const newTask = {
    id: uuidv4(),
    customerId,
    title,
    description: description || '',
    dueDate: dueDate || '',
    priority: priority || 'Medium',
    status: 'Pending',
    assignedTo: assignedTo || 'Unassigned',
    createdAt: new Date().toISOString().split('T')[0]
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id);
  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }
  
  const { customerId, title, description, dueDate, priority, status, assignedTo } = req.body;
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    customerId,
    title,
    description: description || '',
    dueDate,
    priority,
    status,
    assignedTo
  };
  
  res.json(tasks[taskIndex]);
});

// Delete task
app.delete('/api/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id);
  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }
  
  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

// Get all campaigns
app.get('/api/campaigns', (req, res) => {
  res.json(campaigns);
});

// Get campaign by ID
app.get('/api/campaigns/:id', (req, res) => {
  const campaign = campaigns.find(c => c.id === req.params.id);
  if (!campaign) {
    return res.status(404).json({ message: 'Campaign not found' });
  }
  res.json(campaign);
});

// Create new campaign
app.post('/api/campaigns', (req, res) => {
  const { name, type, startDate, endDate, budget } = req.body;
  const newCampaign = {
    id: uuidv4(),
    name,
    type: type || 'Email',
    startDate: startDate || '',
    endDate: endDate || '',
    budget: parseFloat(budget) || 0,
    status: 'Planning',
    leadsGenerated: 0,
    conversions: 0
  };
  campaigns.push(newCampaign);
  res.status(201).json(newCampaign);
});

// Update campaign
app.put('/api/campaigns/:id', (req, res) => {
  const campaignIndex = campaigns.findIndex(c => c.id === req.params.id);
  if (campaignIndex === -1) {
    return res.status(404).json({ message: 'Campaign not found' });
  }
  
  const { name, type, startDate, endDate, budget, status, leadsGenerated, conversions } = req.body;
  campaigns[campaignIndex] = {
    ...campaigns[campaignIndex],
    name,
    type,
    startDate,
    endDate,
    budget: parseFloat(budget) || 0,
    status,
    leadsGenerated: parseInt(leadsGenerated) || 0,
    conversions: parseInt(conversions) || 0
  };
  
  res.json(campaigns[campaignIndex]);
});

// Delete campaign
app.delete('/api/campaigns/:id', (req, res) => {
  const campaignIndex = campaigns.findIndex(c => c.id === req.params.id);
  if (campaignIndex === -1) {
    return res.status(404).json({ message: 'Campaign not found' });
  }
  
  campaigns.splice(campaignIndex, 1);
  res.status(204).send();
});

// Properties routes

// Get all properties
app.get('/api/properties', (req, res) => {
  res.json(properties);
});

// Get property by ID
app.get('/api/properties/:id', (req, res) => {
  const property = properties.find(p => p.id === req.params.id);
  if (!property) {
    return res.status(404).json({ message: 'Property not found' });
  }
  res.json(property);
});

// Create new property
app.post('/api/properties', (req, res) => {
  const { customerId, address, type, price, bedrooms, bathrooms, squareFeet, status, listingDate } = req.body;
  const newProperty = {
    id: uuidv4(),
    customerId,
    address,
    type: type || 'Residential',
    price: parseFloat(price) || 0,
    bedrooms: parseInt(bedrooms) || 0,
    bathrooms: parseInt(bathrooms) || 0,
    squareFeet: parseInt(squareFeet) || 0,
    status: status || 'Available',
    listingDate: listingDate || new Date().toISOString().split('T')[0]
  };
  properties.push(newProperty);
  res.status(201).json(newProperty);
});

// Update property
app.put('/api/properties/:id', (req, res) => {
  const propertyIndex = properties.findIndex(p => p.id === req.params.id);
  if (propertyIndex === -1) {
    return res.status(404).json({ message: 'Property not found' });
  }
  
  const { customerId, address, type, price, bedrooms, bathrooms, squareFeet, status, listingDate } = req.body;
  properties[propertyIndex] = {
    ...properties[propertyIndex],
    customerId,
    address,
    type: type || properties[propertyIndex].type,
    price: parseFloat(price) || properties[propertyIndex].price,
    bedrooms: parseInt(bedrooms) || properties[propertyIndex].bedrooms,
    bathrooms: parseInt(bathrooms) || properties[propertyIndex].bathrooms,
    squareFeet: parseInt(squareFeet) || properties[propertyIndex].squareFeet,
    status: status || properties[propertyIndex].status,
    listingDate: listingDate || properties[propertyIndex].listingDate
  };
  
  res.json(properties[propertyIndex]);
});

// Delete property
app.delete('/api/properties/:id', (req, res) => {
  const propertyIndex = properties.findIndex(p => p.id === req.params.id);
  if (propertyIndex === -1) {
    return res.status(404).json({ message: 'Property not found' });
  }
  
  properties.splice(propertyIndex, 1);
  res.status(204).send();
});

// Reservations routes

// Get all reservations
app.get('/api/reservations', (req, res) => {
  res.json(restaurantReservations);
});

// Get reservation by ID
app.get('/api/reservations/:id', (req, res) => {
  const reservation = restaurantReservations.find(r => r.id === req.params.id);
  if (!reservation) {
    return res.status(404).json({ message: 'Reservation not found' });
  }
  res.json(reservation);
});

// Create new reservation
app.post('/api/reservations', (req, res) => {
  const { customerId, date, time, partySize, table, specialRequests, status } = req.body;
  const newReservation = {
    id: uuidv4(),
    customerId,
    date,
    time,
    partySize: parseInt(partySize) || 2,
    table: table || 'Unassigned',
    specialRequests: specialRequests || '',
    status: status || 'Pending'
  };
  restaurantReservations.push(newReservation);
  res.status(201).json(newReservation);
});

// Update reservation
app.put('/api/reservations/:id', (req, res) => {
  const reservationIndex = restaurantReservations.findIndex(r => r.id === req.params.id);
  if (reservationIndex === -1) {
    return res.status(404).json({ message: 'Reservation not found' });
  }
  
  const { customerId, date, time, partySize, table, specialRequests, status } = req.body;
  restaurantReservations[reservationIndex] = {
    ...restaurantReservations[reservationIndex],
    customerId,
    date,
    time,
    partySize: parseInt(partySize) || restaurantReservations[reservationIndex].partySize,
    table: table || restaurantReservations[reservationIndex].table,
    specialRequests: specialRequests || restaurantReservations[reservationIndex].specialRequests,
    status: status || restaurantReservations[reservationIndex].status
  };
  
  res.json(restaurantReservations[reservationIndex]);
});

// Delete reservation
app.delete('/api/reservations/:id', (req, res) => {
  const reservationIndex = restaurantReservations.findIndex(r => r.id === req.params.id);
  if (reservationIndex === -1) {
    return res.status(404).json({ message: 'Reservation not found' });
  }
  
  restaurantReservations.splice(reservationIndex, 1);
  res.status(204).send();
});

// Enhanced analytics data
app.get('/api/analytics', (req, res) => {
  // Customer status distribution
  const statusDistribution = {};
  customers.forEach(customer => {
    statusDistribution[customer.status] = (statusDistribution[customer.status] || 0) + 1;
  });

  // Interactions by type
  const interactionTypes = {};
  interactions.forEach(interaction => {
    interactionTypes[interaction.type] = (interactionTypes[interaction.type] || 0) + 1;
  });

  // Customers by company
  const companies = {};
  customers.forEach(customer => {
    companies[customer.company] = (companies[customer.company] || 0) + 1;
  });

  // Deals by stage
  const dealStages = {};
  deals.forEach(deal => {
    dealStages[deal.stage] = (dealStages[deal.stage] || 0) + 1;
  });

  // Total deal value
  const totalDealValue = deals.reduce((sum, deal) => sum + deal.value, 0);

  // Tasks by status
  const taskStatus = {};
  tasks.forEach(task => {
    taskStatus[task.status] = (taskStatus[task.status] || 0) + 1;
  });

  // Campaign performance
  const campaignPerformance = campaigns.map(campaign => ({
    name: campaign.name,
    roi: campaign.budget > 0 ? (campaign.conversions * 1000 / campaign.budget).toFixed(2) : '0.00'
  }));

  // Properties by type
  const propertyTypes = {};
  properties.forEach(property => {
    propertyTypes[property.type] = (propertyTypes[property.type] || 0) + 1;
  });

  // Reservations by status
  const reservationStatus = {};
  restaurantReservations.forEach(reservation => {
    reservationStatus[reservation.status] = (reservationStatus[reservation.status] || 0) + 1;
  });

  // Customers by industry
  const customerIndustries = {};
  customers.forEach(customer => {
    const industry = customer.industry || 'General';
    customerIndustries[industry] = (customerIndustries[industry] || 0) + 1;
  });

  res.json({
    totalCustomers: customers.length,
    totalInteractions: interactions.length,
    totalDeals: deals.length,
    totalTasks: tasks.length,
    totalCampaigns: campaigns.length,
    totalProperties: properties.length,
    totalReservations: restaurantReservations.length,
    totalDealValue: totalDealValue.toFixed(2),
    statusDistribution,
    interactionTypes,
    companies,
    dealStages,
    taskStatus,
    campaignPerformance,
    propertyTypes,
    reservationStatus,
    customerIndustries
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
const { v4: uuidv4 } = require('uuid');
const { 
  customerService, 
  dealService, 
  taskService, 
  campaignService, 
  propertyService, 
  reservationService 
} = require('./services/database');

// Sample data for demonstration
const sampleCustomers = [
  {
    id: uuidv4(),
    name: 'John Doe',
    email: 'john.doe@techcorp.com',
    phone: '555-0101',
    company: 'TechCorp',
    title: 'CTO',
    address: '123 Innovation Blvd, San Francisco, CA',
    industry: 'Technology',
    website: 'https://techcorp.com',
    status: 'Active',
    source: 'Website'
  },
  {
    id: uuidv4(),
    name: 'Jane Smith',
    email: 'jane.smith@realestategroup.com',
    phone: '555-0102',
    company: 'Prime Real Estate Group',
    title: 'Property Manager',
    address: '456 Property Ave, New York, NY',
    industry: 'Real Estate',
    website: 'https://realestategroup.com',
    status: 'Active',
    source: 'Referral'
  },
  {
    id: uuidv4(),
    name: 'Robert Johnson',
    email: 'robert.johnson@gourmetdining.com',
    phone: '555-0103',
    company: 'Gourmet Dining Inc',
    title: 'Restaurant Manager',
    address: '789 Culinary St, Chicago, IL',
    industry: 'Restaurant',
    website: 'https://gourmetdining.com',
    status: 'Active',
    source: 'Conference'
  },
  {
    id: uuidv4(),
    name: 'Emily Wilson',
    email: 'emily.wilson@healthplus.com',
    phone: '555-0104',
    company: 'HealthPlus Medical',
    title: 'Director of Sales',
    address: '321 Wellness Way, Boston, MA',
    industry: 'Healthcare',
    website: 'https://healthplus.com',
    status: 'Pending',
    source: 'Email Campaign'
  }
];

const sampleDeals = [
  {
    id: uuidv4(),
    customerId: sampleCustomers[0].id, // John Doe
    name: 'Software Development Project',
    value: 75000,
    stage: 'Negotiation',
    probability: 80,
    closeDate: new Date('2025-12-15').toISOString()
  },
  {
    id: uuidv4(),
    customerId: sampleCustomers[2].id, // Robert Johnson
    name: 'Catering Services Contract',
    value: 15000,
    stage: 'Proposal',
    probability: 60,
    closeDate: new Date('2025-11-30').toISOString()
  }
];

const sampleTasks = [
  {
    id: uuidv4(),
    customerId: sampleCustomers[0].id, // John Doe
    title: 'Follow up on proposal',
    description: 'Call John to discuss software development proposal',
    dueDate: new Date('2025-10-25').toISOString(),
    priority: 'High',
    status: 'Pending',
    assignedTo: 'Sales Team'
  },
  {
    id: uuidv4(),
    customerId: sampleCustomers[1].id, // Jane Smith
    title: 'Property listing review',
    description: 'Review new property listings with Prime Real Estate',
    dueDate: new Date('2025-10-24').toISOString(),
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'Property Team'
  }
];

const sampleCampaigns = [
  {
    id: uuidv4(),
    name: 'Q4 Tech Marketing Campaign',
    type: 'Email',
    startDate: new Date('2025-10-01').toISOString(),
    endDate: new Date('2025-12-31').toISOString(),
    budget: 10000,
    status: 'Active',
    leadsGenerated: 120,
    conversions: 24
  }
];

const sampleProperties = [
  {
    id: uuidv4(),
    customerId: sampleCustomers[1].id, // Jane Smith
    address: '123 Maple Street, San Francisco, CA 94102',
    type: 'Single Family Home',
    price: 1250000,
    bedrooms: 4,
    bathrooms: 3,
    squareFeet: 2800,
    status: 'For Sale',
    listingDate: new Date('2025-10-01').toISOString()
  },
  {
    id: uuidv4(),
    customerId: sampleCustomers[1].id, // Jane Smith
    address: '456 Oak Avenue, San Francisco, CA 94103',
    type: 'Condo',
    price: 850000,
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1200,
    status: 'Pending',
    listingDate: new Date('2025-10-10').toISOString()
  },
  {
    id: uuidv4(),
    customerId: sampleCustomers[1].id, // Jane Smith
    address: '789 Pine Street, San Francisco, CA 94104',
    type: 'Townhouse',
    price: 950000,
    bedrooms: 3,
    bathrooms: 2.5,
    squareFeet: 1800,
    status: 'Available',
    listingDate: new Date('2025-10-15').toISOString()
  }
];

const sampleReservations = [
  {
    id: uuidv4(),
    customerId: sampleCustomers[2].id, // Robert Johnson
    date: new Date('2025-10-25').toISOString(),
    time: '19:00',
    partySize: 6,
    table: 'VIP Corner',
    specialRequests: 'Celebrating anniversary, please provide quiet table',
    status: 'Confirmed'
  },
  {
    id: uuidv4(),
    customerId: sampleCustomers[0].id, // John Doe
    date: new Date('2025-10-26').toISOString(),
    time: '20:00',
    partySize: 4,
    table: 'Patio',
    specialRequests: 'Vegetarian options required',
    status: 'Pending'
  }
];

async function populateSampleData() {
  try {
    console.log('Populating sample data...');
    
    // Create customers
    for (const customer of sampleCustomers) {
      await customerService.createCustomer(customer);
      console.log(`Created customer: ${customer.name}`);
    }
    
    // Create deals
    for (const deal of sampleDeals) {
      await dealService.createDeal(deal);
      console.log(`Created deal: ${deal.name}`);
    }
    
    // Create tasks
    for (const task of sampleTasks) {
      await taskService.createTask(task);
      console.log(`Created task: ${task.title}`);
    }
    
    // Create campaigns
    for (const campaign of sampleCampaigns) {
      await campaignService.createCampaign(campaign);
      console.log(`Created campaign: ${campaign.name}`);
    }
    
    // Create properties
    for (const property of sampleProperties) {
      await propertyService.createProperty(property);
      console.log(`Created property: ${property.address}`);
    }
    
    // Create reservations
    for (const reservation of sampleReservations) {
      await reservationService.createReservation(reservation);
      console.log(`Created reservation: ${new Date(reservation.date).toDateString()} at ${reservation.time}`);
    }
    
    console.log('Sample data population complete!');
  } catch (error) {
    console.error('Error populating sample data:', error);
  }
}

// Run the function if this script is executed directly
if (require.main === module) {
  populateSampleData();
}

module.exports = { 
  sampleCustomers, 
  sampleDeals, 
  sampleTasks, 
  sampleCampaigns, 
  sampleProperties, 
  sampleReservations 
};
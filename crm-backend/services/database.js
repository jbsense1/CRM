const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Customer operations
const customerService = {
  getAllCustomers: async () => {
    return await prisma.customer.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
  },

  getCustomerById: async (id) => {
    return await prisma.customer.findUnique({
      where: { id }
    });
  },

  createCustomer: async (customerData) => {
    return await prisma.customer.create({
      data: customerData
    });
  },

  updateCustomer: async (id, customerData) => {
    return await prisma.customer.update({
      where: { id },
      data: customerData
    });
  },

  deleteCustomer: async (id) => {
    return await prisma.customer.delete({
      where: { id }
    });
  }
};

// Interaction operations
const interactionService = {
  getAllInteractions: async () => {
    return await prisma.interaction.findMany({
      orderBy: {
        date: 'desc'
      }
    });
  },

  getCustomerInteractions: async (customerId) => {
    return await prisma.interaction.findMany({
      where: { customerId },
      orderBy: {
        date: 'desc'
      }
    });
  },

  createInteraction: async (interactionData) => {
    return await prisma.interaction.create({
      data: interactionData
    });
  }
};

// Deal operations
const dealService = {
  getAllDeals: async () => {
    return await prisma.deal.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
  },

  getDealById: async (id) => {
    return await prisma.deal.findUnique({
      where: { id }
    });
  },

  createDeal: async (dealData) => {
    return await prisma.deal.create({
      data: dealData
    });
  },

  updateDeal: async (id, dealData) => {
    return await prisma.deal.update({
      where: { id },
      data: dealData
    });
  },

  deleteDeal: async (id) => {
    return await prisma.deal.delete({
      where: { id }
    });
  }
};

// Task operations
const taskService = {
  getAllTasks: async () => {
    return await prisma.task.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
  },

  getTaskById: async (id) => {
    return await prisma.task.findUnique({
      where: { id }
    });
  },

  createTask: async (taskData) => {
    return await prisma.task.create({
      data: taskData
    });
  },

  updateTask: async (id, taskData) => {
    return await prisma.task.update({
      where: { id },
      data: taskData
    });
  },

  deleteTask: async (id) => {
    return await prisma.task.delete({
      where: { id }
    });
  }
};

// Campaign operations
const campaignService = {
  getAllCampaigns: async () => {
    return await prisma.campaign.findMany({
      orderBy: {
        startDate: 'desc'
      }
    });
  },

  getCampaignById: async (id) => {
    return await prisma.campaign.findUnique({
      where: { id }
    });
  },

  createCampaign: async (campaignData) => {
    return await prisma.campaign.create({
      data: campaignData
    });
  },

  updateCampaign: async (id, campaignData) => {
    return await prisma.campaign.update({
      where: { id },
      data: campaignData
    });
  },

  deleteCampaign: async (id) => {
    return await prisma.campaign.delete({
      where: { id }
    });
  }
};

// Property operations (Real Estate)
const propertyService = {
  getAllProperties: async () => {
    return await prisma.property.findMany({
      orderBy: {
        listingDate: 'desc'
      }
    });
  },

  getPropertyById: async (id) => {
    return await prisma.property.findUnique({
      where: { id }
    });
  },

  createProperty: async (propertyData) => {
    return await prisma.property.create({
      data: propertyData
    });
  },

  updateProperty: async (id, propertyData) => {
    return await prisma.property.update({
      where: { id },
      data: propertyData
    });
  },

  deleteProperty: async (id) => {
    return await prisma.property.delete({
      where: { id }
    });
  }
};

// Reservation operations (Restaurant)
const reservationService = {
  getAllReservations: async () => {
    return await prisma.reservation.findMany({
      orderBy: {
        date: 'desc'
      }
    });
  },

  getReservationById: async (id) => {
    return await prisma.reservation.findUnique({
      where: { id }
    });
  },

  createReservation: async (reservationData) => {
    return await prisma.reservation.create({
      data: reservationData
    });
  },

  updateReservation: async (id, reservationData) => {
    return await prisma.reservation.update({
      where: { id },
      data: reservationData
    });
  },

  deleteReservation: async (id) => {
    return await prisma.reservation.delete({
      where: { id }
    });
  }
};

// Analytics service
const analyticsService = {
  getAnalyticsData: async () => {
    // Customer status distribution
    const statusDistribution = await prisma.customer.groupBy({
      by: ['status'],
      _count: {
        status: true
      }
    });

    // Interactions by type
    const interactionTypes = await prisma.interaction.groupBy({
      by: ['type'],
      _count: {
        type: true
      }
    });

    // Customers by company
    const companies = await prisma.customer.groupBy({
      by: ['company'],
      _count: {
        company: true
      }
    });

    // Deals by stage
    const dealStages = await prisma.deal.groupBy({
      by: ['stage'],
      _count: {
        stage: true
      }
    });

    // Total deal value
    const totalDealValueResult = await prisma.deal.aggregate({
      _sum: {
        value: true
      }
    });
    const totalDealValue = totalDealValueResult._sum.value || 0;

    // Tasks by status
    const taskStatus = await prisma.task.groupBy({
      by: ['status'],
      _count: {
        status: true
      }
    });

    // Campaign performance
    const campaigns = await prisma.campaign.findMany({
      select: {
        name: true,
        budget: true,
        conversions: true
      }
    });

    const campaignPerformance = campaigns.map(campaign => ({
      name: campaign.name,
      roi: campaign.budget > 0 ? (campaign.conversions * 1000 / campaign.budget).toFixed(2) : '0.00'
    }));

    // Properties by type
    const propertyTypes = await prisma.property.groupBy({
      by: ['type'],
      _count: {
        type: true
      }
    });

    // Reservations by status
    const reservationStatus = await prisma.reservation.groupBy({
      by: ['status'],
      _count: {
        status: true
      }
    });

    // Customers by industry
    const customerIndustries = await prisma.customer.groupBy({
      by: ['industry'],
      _count: {
        industry: true
      }
    });

    return {
      totalCustomers: await prisma.customer.count(),
      totalInteractions: await prisma.interaction.count(),
      totalDeals: await prisma.deal.count(),
      totalTasks: await prisma.task.count(),
      totalCampaigns: await prisma.campaign.count(),
      totalProperties: await prisma.property.count(),
      totalReservations: await prisma.reservation.count(),
      totalDealValue: totalDealValue.toFixed(2),
      statusDistribution: statusDistribution.reduce((acc, item) => {
        acc[item.status] = item._count.status;
        return acc;
      }, {}),
      interactionTypes: interactionTypes.reduce((acc, item) => {
        acc[item.type] = item._count.type;
        return acc;
      }, {}),
      companies: companies.reduce((acc, item) => {
        acc[item.company] = item._count.company;
        return acc;
      }, {}),
      dealStages: dealStages.reduce((acc, item) => {
        acc[item.stage] = item._count.stage;
        return acc;
      }, {}),
      taskStatus: taskStatus.reduce((acc, item) => {
        acc[item.status] = item._count.status;
        return acc;
      }, {}),
      campaignPerformance,
      propertyTypes: propertyTypes.reduce((acc, item) => {
        acc[item.type] = item._count.type;
        return acc;
      }, {}),
      reservationStatus: reservationStatus.reduce((acc, item) => {
        acc[item.status] = item._count.status;
        return acc;
      }, {}),
      customerIndustries: customerIndustries.reduce((acc, item) => {
        acc[item.industry] = item._count.industry;
        return acc;
      }, {})
    };
  }
};

module.exports = {
  customerService,
  interactionService,
  dealService,
  taskService,
  campaignService,
  propertyService,
  reservationService,
  analyticsService,
  prisma
};
const LeadAnalyticsConnection = {
  async getAnalyticsByStatus(db, dateFilter) {
    const query = `
      SELECT 
        l.lead_status as category,
        COUNT(*) as count,
        ROUND(AVG(l.budget_min), 2) as avg_budget_min,
        ROUND(AVG(l.budget_max), 2) as avg_budget_max,
        COUNT(CASE WHEN l.budget_min IS NOT NULL AND l.budget_max IS NOT NULL THEN 1 END) as leads_with_budget
      FROM leads l
      WHERE 1=1 ${dateFilter}
      GROUP BY l.lead_status
      ORDER BY count DESC
    `;
    return db.any(query);
  },

  async getAnalyticsBySource(db, dateFilter) {
    const query = `
      SELECT 
        l.lead_source as category,
        COUNT(*) as count,
        ROUND(AVG(l.budget_min), 2) as avg_budget_min,
        ROUND(AVG(l.budget_max), 2) as avg_budget_max,
        COUNT(CASE WHEN l.budget_min IS NOT NULL AND l.budget_max IS NOT NULL THEN 1 END) as leads_with_budget
      FROM leads l
      WHERE 1=1 ${dateFilter}
      GROUP BY l.lead_source
      ORDER BY count DESC
    `;
    return db.any(query);
  },

  async getAnalyticsByDate(db, dateFilter) {
    const query = `
      SELECT 
        DATE(l.created_date) as category,
        COUNT(*) as count,
        ROUND(AVG(l.budget_min), 2) as avg_budget_min,
        ROUND(AVG(l.budget_max), 2) as avg_budget_max,
        COUNT(CASE WHEN l.budget_min IS NOT NULL AND l.budget_max IS NOT NULL THEN 1 END) as leads_with_budget
      FROM leads l
      WHERE 1=1 ${dateFilter}
      GROUP BY DATE(l.created_date)
      ORDER BY category DESC
    `;
    return db.any(query);
  },

  async getSummaryData(db, dateFilter) {
    const query = `
      SELECT 
        COUNT(*) as total_leads,
        COUNT(CASE WHEN l.lead_status = 'new' THEN 1 END) as new_leads,
        COUNT(CASE WHEN l.lead_status = 'qualified' THEN 1 END) as qualified_leads,
        COUNT(CASE WHEN l.lead_status = 'converted' THEN 1 END) as converted_leads,
        COUNT(CASE WHEN l.phone IS NOT NULL AND l.phone != '' THEN 1 END) as leads_with_phone,
        COUNT(CASE WHEN l.budget_min IS NOT NULL OR l.budget_max IS NOT NULL THEN 1 END) as leads_with_budget,
        ROUND(AVG(l.budget_min), 2) as avg_min_budget,
        ROUND(AVG(l.budget_max), 2) as avg_max_budget,
        MIN(l.created_date) as oldest_lead_date,
        MAX(l.created_date) as newest_lead_date
      FROM leads l
      WHERE 1=1 ${dateFilter}
    `;
    return db.one(query);
  },

  async getFunnelDataBySource(db, dateFilter) {
    const query = `
      SELECT 
        l.lead_source,
        COUNT(*) as total_leads,
        COUNT(CASE WHEN l.lead_status = 'new' THEN 1 END) as new_count,
        COUNT(CASE WHEN l.lead_status = 'contacted' THEN 1 END) as contacted_count,
        COUNT(CASE WHEN l.lead_status = 'qualified' THEN 1 END) as qualified_count,
        COUNT(CASE WHEN l.lead_status = 'converted' THEN 1 END) as converted_count,
        COUNT(CASE WHEN l.lead_status = 'lost' THEN 1 END) as lost_count,
        ROUND(
          CASE 
            WHEN COUNT(*) > 0 
            THEN (COUNT(CASE WHEN l.lead_status IN ('qualified', 'converted') THEN 1 END)::float / COUNT(*)::float) * 100 
            ELSE 0 
          END, 2
        ) as qualification_rate,
        ROUND(
          CASE 
            WHEN COUNT(*) > 0 
            THEN (COUNT(CASE WHEN l.lead_status = 'converted' THEN 1 END)::float / COUNT(*)::float) * 100 
            ELSE 0 
          END, 2
        ) as conversion_rate
      FROM leads l
      WHERE 1=1 ${dateFilter}
      GROUP BY l.lead_source
      ORDER BY total_leads DESC
    `;
    return db.any(query);
  },

  async getFunnelTotals(db, dateFilter) {
    const query = `
      SELECT 
        COUNT(*) as total_leads,
        COUNT(CASE WHEN l.lead_status = 'new' THEN 1 END) as new_count,
        COUNT(CASE WHEN l.lead_status = 'contacted' THEN 1 END) as contacted_count,
        COUNT(CASE WHEN l.lead_status = 'qualified' THEN 1 END) as qualified_count,
        COUNT(CASE WHEN l.lead_status = 'converted' THEN 1 END) as converted_count,
        COUNT(CASE WHEN l.lead_status = 'lost' THEN 1 END) as lost_count
      FROM leads l
      WHERE 1=1 ${dateFilter}
    `;
    return db.one(query);
  }
};
const LeadAnalyticsGateway = {
  validateAnalyticsParams(period, groupBy) {
    const validPeriods = ['7', '30', '90', '365', 'all'];
    const validGroupBy = ['status', 'source', 'date'];

    if (!validPeriods.includes(period)) {
      return {
        isValid: false,
        error: 'Period must be one of: 7, 30, 90, 365, all'
      };
    }

    if (!validGroupBy.includes(groupBy)) {
      return {
        isValid: false,
        error: 'Group by must be one of: status, source, date'
      };
    }

    return { isValid: true };
  },

  validateFunnelParams(period) {
    const validPeriods = ['7', '30', '90', '365', 'all'];

    if (!validPeriods.includes(period)) {
      return {
        isValid: false,
        error: 'Period must be one of: 7, 30, 90, 365, all'
      };
    }

    return { isValid: true };
  },

  buildDateFilter(period) {
    if (period === 'all') {
      return '';
    }
    return `AND l.created_date >= CURRENT_DATE - INTERVAL '${period} days'`;
  },

  formatAnalyticsResponse(rawAnalytics, rawSummary, period, groupBy) {
    const conversionRate = rawSummary.total_leads > 0 
      ? ((rawSummary.converted_leads / rawSummary.total_leads) * 100).toFixed(2)
      : 0;

    const qualificationRate = rawSummary.total_leads > 0
      ? (((rawSummary.qualified_leads + rawSummary.converted_leads) / rawSummary.total_leads) * 100).toFixed(2)
      : 0;

    return {
      period: period === 'all' ? 'all_time' : `last_${period}_days`,
      group_by: groupBy,
      summary: {
        ...rawSummary,
        conversion_rate_percent: parseFloat(conversionRate),
        qualification_rate_percent: parseFloat(qualificationRate)
      },
      analytics: rawAnalytics,
      generated_at: new Date().toISOString()
    };
  },

  formatFunnelResponse(rawFunnelData, rawTotals, period) {
    const overallQualificationRate = rawTotals.total_leads > 0
      ? (((rawTotals.qualified_count + rawTotals.converted_count) / rawTotals.total_leads) * 100).toFixed(2)
      : 0;
      
    const overallConversionRate = rawTotals.total_leads > 0
      ? ((rawTotals.converted_count / rawTotals.total_leads) * 100).toFixed(2)
      : 0;

    return {
      period: period === 'all' ? 'all_time' : `last_${period}_days`,
      overall: {
        ...rawTotals,
        qualification_rate: parseFloat(overallQualificationRate),
        conversion_rate: parseFloat(overallConversionRate)
      },
      by_source: rawFunnelData,
      generated_at: new Date().toISOString()
    };
  },

  formatErrorResponse(message) {
    return {
      success: false,
      message
    };
  },

  formatSuccessResponse(data) {
    return {
      success: true,
      data
    };
  }
};

const LeadAnalyticsService = {
  async getAnalyticsData(db, groupBy, dateFilter) {
    switch (groupBy) {
      case 'status':
        return LeadAnalyticsConnection.getAnalyticsByStatus(db, dateFilter);
      case 'source':
        return LeadAnalyticsConnection.getAnalyticsBySource(db, dateFilter);
      case 'date':
        return LeadAnalyticsConnection.getAnalyticsByDate(db, dateFilter);
      default:
        throw new Error(`Invalid groupBy parameter: ${groupBy}`);
    }
  },

  async getCompleteAnalytics(db, period, groupBy) {
    const validation = LeadAnalyticsGateway.validateAnalyticsParams(period, groupBy);
    if (!validation.isValid) {
      throw new Error(validation.error);
    }

    const dateFilter = LeadAnalyticsGateway.buildDateFilter(period);
    
    const [analytics, summary] = await Promise.all([
      this.getAnalyticsData(db, groupBy, dateFilter),
      LeadAnalyticsConnection.getSummaryData(db, dateFilter)
    ]);

    return LeadAnalyticsGateway.formatAnalyticsResponse(analytics, summary, period, groupBy);
  },

  async getFunnelData(db, period) {
    const validation = LeadAnalyticsGateway.validateFunnelParams(period);
    if (!validation.isValid) {
      throw new Error(validation.error);
    }

    const dateFilter = LeadAnalyticsGateway.buildDateFilter(period);
    
    const [funnelData, totals] = await Promise.all([
      LeadAnalyticsConnection.getFunnelDataBySource(db, dateFilter),
      LeadAnalyticsConnection.getFunnelTotals(db, dateFilter)
    ]);

    return LeadAnalyticsGateway.formatFunnelResponse(funnelData, totals, period);
  }
};

const handleGetLeadAnalytics = async (req, res, db) => {
  let status = 200;
  let data = {};

  try {
    const { 
      period = '30', 
      group_by = 'status' 
    } = req.query;

    data = await LeadAnalyticsService.getCompleteAnalytics(db, period, group_by);
    data = LeadAnalyticsGateway.formatSuccessResponse(data);
  } catch (error) {
    console.error('Error generating lead analytics:', error);
    data = LeadAnalyticsGateway.formatErrorResponse(
      error.message.includes('must be one of') 
        ? error.message 
        : 'Failed to generate lead analytics'
    );
    status = error.message.includes('must be one of') ? 400 : 500;
  }

  return res.status(status).json(data);
};

const handleGetLeadFunnel = async (req, res, db) => {
  let status = 200;
  let data = {};

  try {
    const { period = '30' } = req.query;

    data = await LeadAnalyticsService.getFunnelData(db, period);
    data = LeadAnalyticsGateway.formatSuccessResponse(data);
  } catch (error) {
    console.error('Error generating lead funnel data:', error);
    data = LeadAnalyticsGateway.formatErrorResponse(
      error.message.includes('must be one of') 
        ? error.message 
        : 'Failed to generate lead funnel data'
    );
    status = error.message.includes('must be one of') ? 400 : 500;
  }

  return res.status(status).json(data);
};

export {
  handleGetLeadAnalytics,
  handleGetLeadFunnel,
  LeadAnalyticsGateway,
  LeadAnalyticsService,
  LeadAnalyticsConnection
};
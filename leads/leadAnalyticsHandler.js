const handleGetLeadAnalytics = async (req, res, db) => {
  try {
    const { 
      period = '30', 
      group_by = 'status' 
    } = req.query;

    const validPeriods = ['7', '30', '90', '365', 'all'];
    if (!validPeriods.includes(period)) {
      return res.status(400).json({
        success: false,
        message: 'Period must be one of: 7, 30, 90, 365, all'
      });
    }

    const validGroupBy = ['status', 'source', 'date'];
    if (!validGroupBy.includes(group_by)) {
      return res.status(400).json({
        success: false,
        message: 'Group by must be one of: status, source, date'
      });
    }
    
    let dateFilter = '';
    if (period !== 'all') {
      dateFilter = `AND l.created_date >= CURRENT_DATE - INTERVAL '${period} days'`;
    }
    
    let analyticsQuery;
    let summaryQuery;
    
    switch (group_by) {
      case 'status':
        analyticsQuery = `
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
        break;
        
      case 'source':
        analyticsQuery = `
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
        break;
        
      case 'date':
        analyticsQuery = `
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
        break;
    }
    
    summaryQuery = `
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

    const [analytics, summary] = await Promise.all([
      db.any(analyticsQuery),
      db.one(summaryQuery)
    ]);

    const conversionRate = summary.total_leads > 0 
      ? ((summary.converted_leads / summary.total_leads) * 100).toFixed(2)
      : 0;

    const qualificationRate = summary.total_leads > 0
      ? (((summary.qualified_leads + summary.converted_leads) / summary.total_leads) * 100).toFixed(2)
      : 0;
    
    res.status(200).json({
      success: true,
      data: {
        period: period === 'all' ? 'all_time' : `last_${period}_days`,
        group_by,
        summary: {
          ...summary,
          conversion_rate_percent: parseFloat(conversionRate),
          qualification_rate_percent: parseFloat(qualificationRate)
        },
        analytics,
        generated_at: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error generating lead analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate lead analytics'
    });
  }
};

const handleGetLeadFunnel = async (req, res, db) => {
  try {
    const { period = '30' } = req.query;
    
    const validPeriods = ['7', '30', '90', '365', 'all'];
    if (!validPeriods.includes(period)) {
      return res.status(400).json({
        success: false,
        message: 'Period must be one of: 7, 30, 90, 365, all'
      });
    }
    
    let dateFilter = '';
    if (period !== 'all') {
      dateFilter = `AND l.created_date >= CURRENT_DATE - INTERVAL '${period} days'`;
    }
    
    const funnelQuery = `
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
    
    const totalQuery = `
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
    
    const [funnelData, totals] = await Promise.all([
      db.any(funnelQuery),
      db.one(totalQuery)
    ]);
    
    const overallQualificationRate = totals.total_leads > 0
      ? (((totals.qualified_count + totals.converted_count) / totals.total_leads) * 100).toFixed(2)
      : 0;
      
    const overallConversionRate = totals.total_leads > 0
      ? ((totals.converted_count / totals.total_leads) * 100).toFixed(2)
      : 0;
    
    res.status(200).json({
      success: true,
      data: {
        period: period === 'all' ? 'all_time' : `last_${period}_days`,
        overall: {
          ...totals,
          qualification_rate: parseFloat(overallQualificationRate),
          conversion_rate: parseFloat(overallConversionRate)
        },
        by_source: funnelData,
        generated_at: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Error generating lead funnel data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate lead funnel data'
    });
  }
};

export {
  handleGetLeadAnalytics,
  handleGetLeadFunnel
};
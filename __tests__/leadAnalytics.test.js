import { describe, test, expect, beforeEach, jest } from '@jest/globals';
import { 
  handleGetLeadAnalytics, 
  handleGetLeadFunnel, 
  LeadAnalyticsGateway, 
  LeadAnalyticsService, 
  LeadAnalyticsConnection 
} from '../leads/leadAnalyticsHandler.js';

describe('Lead Analytics - Refactored Design', () => {
  let mockDb;

  beforeEach(() => {
    mockDb = {
      any: jest.fn(),
      one: jest.fn()
    };
    jest.clearAllMocks();
  });

  describe('LeadAnalyticsGateway', () => {
    test('validates analytics parameters correctly', () => {
      const validResult = LeadAnalyticsGateway.validateAnalyticsParams('30', 'status');
      expect(validResult.isValid).toBe(true);

      const invalidPeriod = LeadAnalyticsGateway.validateAnalyticsParams('invalid', 'status');
      expect(invalidPeriod.isValid).toBe(false);
      expect(invalidPeriod.error).toContain('Period must be one of');

      const invalidGroupBy = LeadAnalyticsGateway.validateAnalyticsParams('30', 'invalid');
      expect(invalidGroupBy.isValid).toBe(false);
      expect(invalidGroupBy.error).toContain('Group by must be one of');
    });

    test('builds date filter correctly', () => {
      expect(LeadAnalyticsGateway.buildDateFilter('all')).toBe('');
      expect(LeadAnalyticsGateway.buildDateFilter('30')).toBe("AND l.created_date >= CURRENT_DATE - INTERVAL '30 days'");
    });

    test('formats analytics response correctly', () => {
      const rawAnalytics = [{ category: 'new', count: 5 }];
      const rawSummary = { total_leads: 10, converted_leads: 2, qualified_leads: 3 };

      const result = LeadAnalyticsGateway.formatAnalyticsResponse(rawAnalytics, rawSummary, '30', 'status');

      expect(result.period).toBe('last_30_days');
      expect(result.group_by).toBe('status');
      expect(result.summary.conversion_rate_percent).toBe(20); 
      expect(result.summary.qualification_rate_percent).toBe(50); 
      expect(result.analytics).toEqual(rawAnalytics);
      expect(result.generated_at).toBeDefined();
    });

    test('formats funnel response correctly', () => {
      const rawFunnelData = [{ lead_source: 'web', total_leads: 5 }];
      const rawTotals = { total_leads: 10, converted_count: 2, qualified_count: 3 };

      const result = LeadAnalyticsGateway.formatFunnelResponse(rawFunnelData, rawTotals, 'all');

      expect(result.period).toBe('all_time');
      expect(result.overall.qualification_rate).toBe(50);
      expect(result.overall.conversion_rate).toBe(20);
      expect(result.by_source).toEqual(rawFunnelData);
    });

    test('handles zero leads in calculations', () => {
      const rawSummary = { total_leads: 0, converted_leads: 0, qualified_leads: 0 };

      const result = LeadAnalyticsGateway.formatAnalyticsResponse([], rawSummary, '30', 'status');

      expect(result.summary.conversion_rate_percent).toBe(0);
      expect(result.summary.qualification_rate_percent).toBe(0);
    });
  });

  describe('LeadAnalyticsConnection', () => {
    test('constructs correct SQL for analytics by status', async () => {
      const mockResults = [{ category: 'new', count: 5 }];
      mockDb.any.mockResolvedValue(mockResults);

      const result = await LeadAnalyticsConnection.getAnalyticsByStatus(mockDb, "AND l.created_date >= CURRENT_DATE - INTERVAL '30 days'");

      expect(mockDb.any).toHaveBeenCalledWith(expect.stringContaining('GROUP BY l.lead_status'));
      expect(mockDb.any).toHaveBeenCalledWith(expect.stringContaining('ORDER BY count DESC'));
      expect(result).toEqual(mockResults);
    });

    test('constructs correct SQL for summary data', async () => {
      const mockSummary = { total_leads: 10, new_leads: 5 };
      mockDb.one.mockResolvedValue(mockSummary);

      const result = await LeadAnalyticsConnection.getSummaryData(mockDb, '');

      expect(mockDb.one).toHaveBeenCalledWith(expect.stringContaining('COUNT(*) as total_leads'));
      expect(result).toEqual(mockSummary);
    });
  });

  describe('LeadAnalyticsService', () => {
    test('gets complete analytics with proper data flow', async () => {
      const mockAnalytics = [{ category: 'new', count: 5 }];
      const mockSummary = { total_leads: 10, converted_leads: 2, qualified_leads: 3 };

      mockDb.any.mockResolvedValue(mockAnalytics);
      mockDb.one.mockResolvedValue(mockSummary);

      const result = await LeadAnalyticsService.getCompleteAnalytics(mockDb, '30', 'status');

      expect(result.analytics).toEqual(mockAnalytics);
      expect(result.summary.total_leads).toBe(10);
      expect(result.summary.conversion_rate_percent).toBe(20);
    });

    test('throws error for invalid parameters', async () => {
      await expect(LeadAnalyticsService.getCompleteAnalytics(mockDb, 'invalid', 'status'))
        .rejects.toThrow('Period must be one of');
    });
  });

  describe('Integration Test - Complete Flow', () => {
    test('validates, processes, and maps data end-to-end', async () => {

      const mockAnalytics = [
        { category: 'new', count: 5, avg_budget_min: 1000 },
        { category: 'qualified', count: 3, avg_budget_min: 1500 }
      ];
      const mockSummary = { 
        total_leads: 10, 
        converted_leads: 2, 
        qualified_leads: 3,
        new_leads: 5
      };

      mockDb.any.mockResolvedValue(mockAnalytics);
      mockDb.one.mockResolvedValue(mockSummary);

      const result = await LeadAnalyticsService.getCompleteAnalytics(mockDb, '30', 'status');

      expect(result.period).toBe('last_30_days');
      expect(result.analytics).toEqual(mockAnalytics);
      expect(result.summary.total_leads).toBe(10);
      expect(result.summary.conversion_rate_percent).toBe(20);
    });
  });
});

const mockLeadAnalyticsData = [
  { category: 'new', count: 25, avg_budget_min: 300000, avg_budget_max: 500000, leads_with_budget: 20 },
  { category: 'qualified', count: 15, avg_budget_min: 350000, avg_budget_max: 550000, leads_with_budget: 15 },
  { category: 'converted', count: 8, avg_budget_min: 400000, avg_budget_max: 600000, leads_with_budget: 8 },
  { category: 'contacted', count: 12, avg_budget_min: 325000, avg_budget_max: 525000, leads_with_budget: 10 },
  { category: 'lost', count: 5, avg_budget_min: 275000, avg_budget_max: 450000, leads_with_budget: 3 }
];

const mockSummaryData = {
  total_leads: 65,
  new_leads: 25,
  qualified_leads: 15,
  converted_leads: 8,
  leads_with_phone: 45,
  leads_with_budget: 56,
  avg_min_budget: 330000,
  avg_max_budget: 530000,
  oldest_lead_date: '2025-05-01T00:00:00.000Z',
  newest_lead_date: '2025-06-28T00:00:00.000Z'
};

const mockFunnelData = [
  {
    lead_source: 'website',
    total_leads: 30,
    new_count: 12,
    contacted_count: 8,
    qualified_count: 6,
    converted_count: 3,
    lost_count: 1,
    qualification_rate: 30.00,
    conversion_rate: 10.00
  },
  {
    lead_source: 'referral',
    total_leads: 20,
    new_count: 8,
    contacted_count: 6,
    qualified_count: 4,
    converted_count: 2,
    lost_count: 0,
    qualification_rate: 30.00,
    conversion_rate: 10.00
  },
  {
    lead_source: 'social_media',
    total_leads: 15,
    new_count: 5,
    contacted_count: 4,
    qualified_count: 3,
    converted_count: 2,
    lost_count: 1,
    qualification_rate: 33.33,
    conversion_rate: 13.33
  }
];

const createMockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('Lead Analytics Handler Tests (MINOR Feature)', () => {
  let mockReq, mockRes, mockDb;

  beforeEach(() => {
    mockReq = { query: {} };
    mockRes = createMockResponse();
    
    mockDb = {
      any: jest.fn(),
      one: jest.fn()
    };
    
    jest.clearAllMocks();
  });

  describe('GET /api/leads/analytics/summary', () => {
    test('should return analytics grouped by status with default parameters', async () => {
      mockDb.any.mockResolvedValue(mockLeadAnalyticsData);
      mockDb.one.mockResolvedValue(mockSummaryData);

      await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: {
          period: 'last_30_days',
          group_by: 'status',
          summary: {
            ...mockSummaryData,
            conversion_rate_percent: 12.31,
            qualification_rate_percent: 35.38 
          },
          analytics: mockLeadAnalyticsData,
          generated_at: expect.any(String)
        }
      });
    });

    test('should handle different period parameters', async () => {
      const periods = ['7', '30', '90', '365', 'all'];
      
      for (const period of periods) {
        const mockRes = createMockResponse();
        const mockDb = { any: jest.fn(), one: jest.fn() };
        
        mockReq.query = { period };
        mockDb.any.mockResolvedValue(mockLeadAnalyticsData);
        mockDb.one.mockResolvedValue(mockSummaryData);

        await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

        expect(mockRes.status).toHaveBeenCalledWith(200);
        const expectedPeriod = period === 'all' ? 'all_time' : `last_${period}_days`;
        
        expect(mockRes.json).toHaveBeenCalledWith(
          expect.objectContaining({
            success: true,
            data: expect.objectContaining({
              period: expectedPeriod
            })
          })
        );
      }
    });

    test('should handle different group_by parameters', async () => {
      const groupByOptions = ['status', 'source', 'date'];
      
      for (const groupBy of groupByOptions) {
        const mockRes = createMockResponse();
        const mockDb = { any: jest.fn(), one: jest.fn() };
        
        mockReq.query = { group_by: groupBy };
        mockDb.any.mockResolvedValue(mockLeadAnalyticsData);
        mockDb.one.mockResolvedValue(mockSummaryData);

        await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith(
          expect.objectContaining({
            success: true,
            data: expect.objectContaining({
              group_by: groupBy
            })
          })
        );
      }
    });

    test('should reject invalid period parameter', async () => {
      mockReq.query = { period: 'invalid' };

      await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Period must be one of: 7, 30, 90, 365, all'
      });
    });

    test('should reject invalid group_by parameter', async () => {
      mockReq.query = { group_by: 'invalid' };

      await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Group by must be one of: status, source, date'
      });
    });

    test('should handle database errors gracefully', async () => {
      const originalConsoleError = console.error;
      console.error = jest.fn();
      
      mockDb.any.mockRejectedValue(new Error('Database connection failed'));

      await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Failed to generate lead analytics'
      });
      
      console.error = originalConsoleError;
    });

    test('should calculate conversion rates correctly with zero leads', async () => {
      const emptyData = {
        total_leads: 0,
        new_leads: 0,
        qualified_leads: 0,
        converted_leads: 0,
        leads_with_phone: 0,
        leads_with_budget: 0,
        avg_min_budget: null,
        avg_max_budget: null,
        oldest_lead_date: null,
        newest_lead_date: null
      };

      mockDb.any.mockResolvedValue([]);
      mockDb.one.mockResolvedValue(emptyData);

      await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: true,
          data: expect.objectContaining({
            summary: expect.objectContaining({
              conversion_rate_percent: 0,
              qualification_rate_percent: 0
            })
          })
        })
      );
    });
  });

  describe('GET /api/leads/analytics/funnel', () => {
    test('should return funnel data with default parameters', async () => {
      const mockTotals = {
        total_leads: 65,
        new_count: 25,
        contacted_count: 18,
        qualified_count: 13,
        converted_count: 7,
        lost_count: 2
      };

      mockDb.any.mockResolvedValue(mockFunnelData);
      mockDb.one.mockResolvedValue(mockTotals);

      await handleGetLeadFunnel(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        data: {
          period: 'last_30_days',
          overall: {
            ...mockTotals,
            qualification_rate: 30.77, 
            conversion_rate: 10.77 
          },
          by_source: mockFunnelData,
          generated_at: expect.any(String)
        }
      });
    });

    test('should handle different period parameters for funnel', async () => {
      const periods = ['7', '90', '365', 'all'];
      
      for (const period of periods) {
        const mockRes = createMockResponse();
        const mockDb = { any: jest.fn(), one: jest.fn() };
        
        mockReq.query = { period };
        mockDb.any.mockResolvedValue(mockFunnelData);
        mockDb.one.mockResolvedValue({
          total_leads: 30,
          new_count: 10,
          contacted_count: 8,
          qualified_count: 6,
          converted_count: 4,
          lost_count: 2
        });

        await handleGetLeadFunnel(mockReq, mockRes, mockDb);

        expect(mockRes.status).toHaveBeenCalledWith(200);
        const expectedPeriod = period === 'all' ? 'all_time' : `last_${period}_days`;
        expect(mockRes.json).toHaveBeenCalledWith(
          expect.objectContaining({
            success: true,
            data: expect.objectContaining({
              period: expectedPeriod
            })
          })
        );
      }
    });

    test('should reject invalid period parameter for funnel', async () => {
      mockReq.query = { period: 'invalid' };

      await handleGetLeadFunnel(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Period must be one of: 7, 30, 90, 365, all'
      });
    });

    test('should handle empty funnel data', async () => {
      const emptyTotals = {
        total_leads: 0,
        new_count: 0,
        contacted_count: 0,
        qualified_count: 0,
        converted_count: 0,
        lost_count: 0
      };

      mockDb.any.mockResolvedValue([]);
      mockDb.one.mockResolvedValue(emptyTotals);

      await handleGetLeadFunnel(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: true,
          data: expect.objectContaining({
            overall: expect.objectContaining({
              qualification_rate: 0,
              conversion_rate: 0
            }),
            by_source: []
          })
        })
      );
    });

    test('should handle database errors in funnel endpoint', async () => {
      const originalConsoleError = console.error;
      console.error = jest.fn();
      
      mockDb.any.mockRejectedValue(new Error('Database query failed'));

      await handleGetLeadFunnel(mockReq, mockRes, mockDb);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'Failed to generate lead funnel data'
      });
      
      console.error = originalConsoleError;
    });
  });

  describe('Analytics Data Quality Tests', () => {
    test('should ensure analytics response has required fields', async () => {
      mockDb.any.mockResolvedValue(mockLeadAnalyticsData);
      mockDb.one.mockResolvedValue(mockSummaryData);

      await handleGetLeadAnalytics(mockReq, mockRes, mockDb);

      const response = mockRes.json.mock.calls[0][0];
      expect(response.data).toHaveProperty('period');
      expect(response.data).toHaveProperty('group_by');
      expect(response.data).toHaveProperty('summary');
      expect(response.data).toHaveProperty('analytics');
      expect(response.data).toHaveProperty('generated_at');
      
      // Verify summary has calculated rates
      expect(response.data.summary).toHaveProperty('conversion_rate_percent');
      expect(response.data.summary).toHaveProperty('qualification_rate_percent');
    });

    test('should ensure funnel response has required fields', async () => {
      mockDb.any.mockResolvedValue(mockFunnelData);
      mockDb.one.mockResolvedValue({
        total_leads: 30,
        new_count: 10,
        contacted_count: 8,
        qualified_count: 6,
        converted_count: 4,
        lost_count: 2
      });

      await handleGetLeadFunnel(mockReq, mockRes, mockDb);

      const response = mockRes.json.mock.calls[0][0];
      expect(response.data).toHaveProperty('period');
      expect(response.data).toHaveProperty('overall');
      expect(response.data).toHaveProperty('by_source');
      expect(response.data).toHaveProperty('generated_at');
      
      expect(response.data.overall).toHaveProperty('qualification_rate');
      expect(response.data.overall).toHaveProperty('conversion_rate');
      
      expect(Array.isArray(response.data.by_source)).toBe(true);
    });
  });
});
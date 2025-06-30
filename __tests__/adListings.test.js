import { handleGetListings } from '../ads/adListingHandler';
import jest from 'jest-mock';

describe('handleGetListings', () => {
  let mockDb, mockReq, mockRes;

  beforeEach(() => {
    mockDb = {
      any: jest.fn()
    };
    
    mockReq = {
      query: {}
    };
    
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  test('returns all listings when no filters provided', async () => {
    const mockListings = [{ id: 1, description: 'Test ad' }];
    mockDb.any.mockResolvedValue(mockListings);

    await handleGetListings(mockDb, mockReq, mockRes);

    expect(mockDb.any).toHaveBeenCalledWith('SELECT * FROM ad_listings', []);
    expect(mockRes.json).toHaveBeenCalledWith(mockListings);
  });

  test('filters by search term when provided', async () => {
    mockReq.query.search = 'furniture';
    const mockListings = [{ id: 1, description: 'furniture for sale' }];
    mockDb.any.mockResolvedValue(mockListings);

    await handleGetListings(mockDb, mockReq, mockRes);

    expect(mockDb.any).toHaveBeenCalledWith(
      'SELECT * FROM ad_listings WHERE (\n        description ILIKE $1\n        OR category ILIKE $1\n      )',
      ['%furniture%']
    );
    expect(mockRes.json).toHaveBeenCalledWith(mockListings);
  });
});
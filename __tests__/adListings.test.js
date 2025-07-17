import { handleGetListings } from '../ads/adListingHandler';
import jest from 'jest-mock';

describe('handleGetListings', () => {
  let mockDb, mockReq, mockRes;

  beforeEach(() => {
    mockDb = { any: jest.fn() };
    mockReq = { query: {} };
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
    const filteredListings = [
      { id: 1, description: 'furniture for sale' },
      { id: 2, description: 'furniture set' }
    ];
    mockDb.any.mockResolvedValue(filteredListings);

    await handleGetListings(mockDb, mockReq, mockRes);

    expect(mockDb.any.mock.calls[0][0]).toEqual(expect.stringContaining('description ILIKE $1'));
    expect(mockDb.any.mock.calls[0][1]).toEqual(['%furniture%']);
    expect(mockRes.json).toHaveBeenCalledWith(filteredListings);
  });

  test('returns empty array if no listings match search', async () => {
    mockReq.query.search = 'nonexistent';
    mockDb.any.mockResolvedValue([]);

    await handleGetListings(mockDb, mockReq, mockRes);

    expect(mockRes.json).toHaveBeenCalledWith([]);
  });
});
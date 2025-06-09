// services/leases.service.js
// Data access layer for bike leases using dedicated bike_leases table

class LeaseService {
  constructor(db) {
    this.db = db;
  }

  // Get all leases with optional filtering
  async getAllLeases(filters = {}) {
    let query = `
      SELECT 
        l.id,
        l.bike_id as "bikeId",
        l.renter_id as "renterId",
        l.start_date as "startDate",
        l.end_date as "endDate",
        l.duration,
        l.total_cost as "totalCost",
        l.status,
        l.pickup_location as "pickupLocation",
        l.return_location as "returnLocation",
        l.created_at as "createdAt",
        l.updated_at as "updatedAt",
        b.name as "bikeName",
        b.brand as "bikeBrand",
        b.model as "bikeModel",
        b.bike_type as "bikeType",
        u.name as "renterName",
        u.email as "renterEmail"
      FROM bike_leases l
      LEFT JOIN bikes b ON l.bike_id = b.id
      LEFT JOIN bike_users u ON l.renter_id = u.id
      WHERE 1=1
    `;
    
    const params = [];
    let paramCount = 0;

    // Add filters
    if (filters.status) {
      query += ` AND l.status = $${++paramCount}`;
      params.push(filters.status);
    }
    
    if (filters.bikeId) {
      query += ` AND l.bike_id = $${++paramCount}`;
      params.push(filters.bikeId);
    }
    
    if (filters.renterId) {
      query += ` AND l.renter_id = $${++paramCount}`;
      params.push(filters.renterId);
    }
    
    if (filters.startDateFrom) {
      query += ` AND l.start_date >= $${++paramCount}`;
      params.push(filters.startDateFrom);
    }
    
    if (filters.startDateTo) {
      query += ` AND l.start_date <= $${++paramCount}`;
      params.push(filters.startDateTo);
    }

    query += ` ORDER BY l.created_at DESC`;

    // Add pagination if provided
    if (filters.limit) {
      query += ` LIMIT $${++paramCount}`;
      params.push(parseInt(filters.limit));
      
      if (filters.offset) {
        query += ` OFFSET $${++paramCount}`;
        params.push(parseInt(filters.offset));
      }
    }

    return this.db.any(query, params);
  }

  // Get single lease by ID
  async getLeaseById(id) {
    const query = `
      SELECT 
        l.id,
        l.bike_id as "bikeId",
        l.renter_id as "renterId",
        l.start_date as "startDate",
        l.end_date as "endDate",
        l.duration,
        l.total_cost as "totalCost",
        l.status,
        l.pickup_location as "pickupLocation",
        l.return_location as "returnLocation",
        l.created_at as "createdAt",
        l.updated_at as "updatedAt",
        b.name as "bikeName",
        b.brand as "bikeBrand",
        b.model as "bikeModel",
        b.bike_type as "bikeType",
        b.price_per_day as "pricePerDay",
        b.price_per_week as "pricePerWeek",
        b.price_per_month as "pricePerMonth",
        u.name as "renterName",
        u.email as "renterEmail",
        u.phone as "renterPhone"
      FROM bike_leases l
      LEFT JOIN bikes b ON l.bike_id = b.id
      LEFT JOIN bike_users u ON l.renter_id = u.id
      WHERE l.id = $1
    `;
    
    return this.db.oneOrNone(query, [id]);
  }

  // Create new lease
  async createLease(leaseData) {
    const {
      bikeId,
      renterId,
      startDate,
      endDate,
      duration,
      totalCost,
      pickupLocation,
      returnLocation,
      status = 'pending'
    } = leaseData;

    // Check bike availability first
    const isAvailable = await this.checkBikeAvailability(bikeId, startDate, endDate);
    if (!isAvailable) {
      throw new Error('Bike is not available for the selected dates');
    }

    const query = `
      INSERT INTO bike_leases (
        bike_id, renter_id, start_date, end_date, duration,
        total_cost, status, pickup_location, return_location
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9
      ) RETURNING 
        id,
        bike_id as "bikeId",
        renter_id as "renterId",
        start_date as "startDate",
        end_date as "endDate",
        duration,
        total_cost as "totalCost",
        status,
        pickup_location as "pickupLocation",
        return_location as "returnLocation",
        created_at as "createdAt",
        updated_at as "updatedAt"
    `;

    return this.db.one(query, [
      bikeId, renterId, startDate, endDate, duration,
      totalCost, status, pickupLocation, returnLocation || pickupLocation
    ]);
  }

  // Check bike availability for date range (excluding specific lease)
  async checkBikeAvailability(bikeId, startDate, endDate, excludeLeaseId = null) {
    let query = `
      SELECT COUNT(*) as count 
      FROM bike_leases 
      WHERE bike_id = $1 
        AND status IN ('confirmed', 'active')
        AND (
          (start_date <= $2 AND end_date >= $2) OR
          (start_date <= $3 AND end_date >= $3) OR
          (start_date >= $2 AND end_date <= $3)
        )
    `;

    const params = [bikeId, startDate, endDate];

    if (excludeLeaseId) {
      query += ` AND id != $4`;
      params.push(excludeLeaseId);
    }

    const result = await this.db.one(query, params);
    return parseInt(result.count) === 0;
  }

  // Calculate lease cost based on duration
  async calculateLeaseCost(bikeId, duration) {
    const bike = await this.db.oneOrNone(
      'SELECT price_per_day, price_per_week, price_per_month FROM bikes WHERE id = $1',
      [bikeId]
    );

    if (!bike) {
      throw new Error('Bike not found');
    }

    if (duration >= 30) {
      return Math.ceil(duration / 30) * bike.price_per_month;
    } else if (duration >= 7) {
      return Math.ceil(duration / 7) * bike.price_per_week;
    } else {
      return duration * bike.price_per_day;
    }
  }

  // Get leases by bike
  async getLeasesByBike(bikeId) {
    return this.getAllLeases({ bikeId });
  }

  // Get leases by renter
  async getLeasesByRenter(renterId) {
    return this.getAllLeases({ renterId });
  }
}

export default LeaseService;
// services/bikes.service.js
// Data access layer for bikes (bikes table) using pg-promise

class BikeService {
  constructor(db) {
    this.db = db;
  }

  // Get all bikes with optional filtering
  async getAllBikes(filters = {}) {
    let query = `
      SELECT 
        id,
        title as name,
        bike_type as type,
        brand,
        model,
        description,
        image_url as "imageUrl",
        price_per_day as "pricePerDay",
        price_per_week as "pricePerWeek", 
        price_per_month as "pricePerMonth",
        available,
        features,
        specifications,
        city,
        state,
        zip,
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM bikes 
      WHERE 1=1
    `;
    
    const params = [];
    let paramCount = 0;

    // Add filters
    if (filters.type) {
      query += ` AND bike_type = $${++paramCount}`;
      params.push(filters.type);
    }
    
    if (filters.available !== undefined) {
      query += ` AND available = $${++paramCount}`;
      params.push(filters.available);
    }
    
    if (filters.brand) {
      query += ` AND LOWER(brand) LIKE $${++paramCount}`;
      params.push(`%${filters.brand.toLowerCase()}%`);
    }
    
    if (filters.maxPricePerDay) {
      query += ` AND price_per_day <= $${++paramCount}`;
      params.push(filters.maxPricePerDay);
    }
    
    if (filters.searchTerm) {
      query += ` AND (LOWER(title) LIKE $${++paramCount} OR LOWER(brand) LIKE $${paramCount} OR LOWER(description) LIKE $${paramCount})`;
      params.push(`%${filters.searchTerm.toLowerCase()}%`);
    }

    query += ` ORDER BY created_at DESC`;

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

  // Get single bike by ID
  async getBikeById(id) {
    const query = `
      SELECT 
        id,
        title as name,
        bike_type as type,
        brand,
        model,
        description,
        image_url as "imageUrl",
        price_per_day as "pricePerDay",
        price_per_week as "pricePerWeek",
        price_per_month as "pricePerMonth",
        available,
        features,
        specifications,
        city,
        state,
        zip,
        created_at as "createdAt",
        updated_at as "updatedAt"
      FROM bikes 
      WHERE id = $1
    `;
    
    return this.db.oneOrNone(query, [id]);
  }

  // Create new bike
  async createBike(bikeData) {
    const {
      name,
      type,
      brand,
      model,
      description,
      imageUrl,
      pricePerDay,
      pricePerWeek,
      pricePerMonth,
      available = true,
      features = [],
      specifications = {},
      city,
      state,
      zip,
      ownerId = 1 // Default owner - you may want to get this from auth
    } = bikeData;

    const query = `
      INSERT INTO bikes (
        owner_id, title, bike_type, brand, model, description,
        image_url, price_per_day, price_per_week, price_per_month,
        available, features, specifications, city, state, zip
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16
      ) RETURNING 
        id,
        title as name,
        bike_type as type,
        brand,
        model,
        description,
        image_url as "imageUrl",
        price_per_day as "pricePerDay",
        price_per_week as "pricePerWeek",
        price_per_month as "pricePerMonth",
        available,
        features,
        specifications,
        city,
        state,
        zip,
        created_at as "createdAt",
        updated_at as "updatedAt"
    `;

    return this.db.one(query, [
      ownerId, name, type, brand, model, description,
      imageUrl, pricePerDay, pricePerWeek, pricePerMonth,
      available, JSON.stringify(features), JSON.stringify(specifications),
      city, state, zip
    ]);
  }

  // Full update (PUT)
  async updateBike(id, bikeData) {
    const {
      name,
      type,
      brand,
      model,
      description,
      imageUrl,
      pricePerDay,
      pricePerWeek,
      pricePerMonth,
      available,
      features,
      specifications,
      city,
      state,
      zip
    } = bikeData;

    const query = `
      UPDATE bikes SET
        title = $2,
        bike_type = $3,
        brand = $4,
        model = $5,
        description = $6,
        image_url = $7,
        price_per_day = $8,
        price_per_week = $9,
        price_per_month = $10,
        available = $11,
        features = $12,
        specifications = $13,
        city = $14,
        state = $15,
        zip = $16,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING 
        id,
        title as name,
        bike_type as type,
        brand,
        model,
        description,
        image_url as "imageUrl",
        price_per_day as "pricePerDay",
        price_per_week as "pricePerWeek",
        price_per_month as "pricePerMonth",
        available,
        features,
        specifications,
        city,
        state,
        zip,
        created_at as "createdAt",
        updated_at as "updatedAt"
    `;

    return this.db.oneOrNone(query, [
      id, name, type, brand, model, description,
      imageUrl, pricePerDay, pricePerWeek, pricePerMonth,
      available, JSON.stringify(features), JSON.stringify(specifications),
      city, state, zip
    ]);
  }

  // Partial update (PATCH)
  async patchBike(id, updates) {
    const allowedFields = [
      'title', 'bike_type', 'brand', 'model', 'description',
      'image_url', 'price_per_day', 'price_per_week', 'price_per_month',
      'available', 'features', 'specifications', 'city', 'state', 'zip'
    ];

    const setClauses = [];
    const params = [id];
    let paramCount = 1;

    // Map frontend field names to database columns
    const fieldMapping = {
      name: 'title',
      type: 'bike_type',
      imageUrl: 'image_url',
      pricePerDay: 'price_per_day',
      pricePerWeek: 'price_per_week',
      pricePerMonth: 'price_per_month'
    };

    Object.keys(updates).forEach(key => {
      const dbField = fieldMapping[key] || key;
      
      if (allowedFields.includes(dbField)) {
        setClauses.push(`${dbField} = $${++paramCount}`);
        
        // Handle JSON fields
        if (dbField === 'features' || dbField === 'specifications') {
          params.push(JSON.stringify(updates[key]));
        } else {
          params.push(updates[key]);
        }
      }
    });

    if (setClauses.length === 0) {
      throw new Error('No valid fields to update');
    }

    // Always update the timestamp
    setClauses.push('updated_at = CURRENT_TIMESTAMP');

    const query = `
      UPDATE bikes SET ${setClauses.join(', ')}
      WHERE id = $1
      RETURNING 
        id,
        title as name,
        bike_type as type,
        brand,
        model,
        description,
        image_url as "imageUrl",
        price_per_day as "pricePerDay",
        price_per_week as "pricePerWeek",
        price_per_month as "pricePerMonth",
        available,
        features,
        specifications,
        city,
        state,
        zip,
        created_at as "createdAt",
        updated_at as "updatedAt"
    `;

    return this.db.oneOrNone(query, params);
  }

  // Delete bike
  async deleteBike(id) {
    // Check if bike has active bookings first
    const activeBookings = await this.db.oneOrNone(
      'SELECT COUNT(*) as count FROM bike_leasings WHERE bike_id = $1 AND status = $2',
      [id, 'confirmed']
    );

    if (activeBookings && parseInt(activeBookings.count) > 0) {
      throw new Error('Cannot delete bike with active bookings');
    }

    const query = 'DELETE FROM bikes WHERE id = $1 RETURNING id';
    const result = await this.db.oneOrNone(query, [id]);
    
    return result ? { deleted: true, id: result.id } : null;
  }

  // Check bike availability for date range
  async checkAvailability(bikeId, startDate, endDate) {
    const query = `
      SELECT COUNT(*) as count 
      FROM bike_leasings
      WHERE bike_id = $1 
        AND status IN ('confirmed', 'pending')
        AND (
          (start_date <= $2 AND end_date >= $2) OR
          (start_date <= $3 AND end_date >= $3) OR
          (start_date >= $2 AND end_date <= $3)
        )
    `;

    const result = await this.db.one(query, [bikeId, startDate, endDate]);
    return parseInt(result.count) === 0;
  }
}

export default BikeService;
// validations/leases.validation.js
// Input validation schemas for lease operations

const validateLeaseCreate = (req, res, next) => {
  const { bikeId, renterId, startDate, endDate, duration, totalCost, pickupLocation } = req.body;
  const errors = [];

  // Required fields
  if (!bikeId || isNaN(parseInt(bikeId)) || parseInt(bikeId) < 1) {
    errors.push('Bike ID is required and must be a positive integer');
  }

  if (!renterId || isNaN(parseInt(renterId)) || parseInt(renterId) < 1) {
    errors.push('Renter ID is required and must be a positive integer');
  }

  if (!startDate || !isValidDate(startDate)) {
    errors.push('Start date is required and must be in YYYY-MM-DD format');
  }

  if (!endDate || !isValidDate(endDate)) {
    errors.push('End date is required and must be in YYYY-MM-DD format');
  }

  // Date validation
  if (startDate && endDate && isValidDate(startDate) && isValidDate(endDate)) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      errors.push('Start date cannot be in the past');
    }

    if (end <= start) {
      errors.push('End date must be after start date');
    }

    // Calculate expected duration
    const expectedDuration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    
    if (duration && duration !== expectedDuration) {
      errors.push(`Duration (${duration}) does not match date range (${expectedDuration} days)`);
    }

    // Set duration if not provided
    if (!duration) {
      req.body.duration = expectedDuration;
    }
  }

  if (duration !== undefined && (isNaN(parseInt(duration)) || parseInt(duration) < 1)) {
    errors.push('Duration must be a positive integer');
  }

  if (totalCost !== undefined && (isNaN(parseFloat(totalCost)) || parseFloat(totalCost) < 0)) {
    errors.push('Total cost must be a non-negative number');
  }

  if (!pickupLocation || typeof pickupLocation !== 'string' || pickupLocation.trim().length === 0) {
    errors.push('Pickup location is required and must be a non-empty string');
  }

  // Optional fields validation
  if (req.body.returnLocation && typeof req.body.returnLocation !== 'string') {
    errors.push('Return location must be a string');
  }

  if (req.body.status && !['pending', 'confirmed', 'active', 'completed', 'cancelled'].includes(req.body.status)) {
    errors.push('Status must be one of: pending, confirmed, active, completed, cancelled');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  // Convert string values to appropriate types
  req.body.bikeId = parseInt(req.body.bikeId);
  req.body.renterId = parseInt(req.body.renterId);
  if (req.body.duration) req.body.duration = parseInt(req.body.duration);
  if (req.body.totalCost) req.body.totalCost = parseFloat(req.body.totalCost);

  next();
};

const validateLeaseUpdate = (req, res, next) => {
  // For PUT (full update), require all fields like create
  return validateLeaseCreate(req, res, next);
};

const validateLeasePatch = (req, res, next) => {
  const updates = req.body;
  const errors = [];

  // At least one field must be provided
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      error: 'At least one field must be provided for update'
    });
  }

  // Validate only provided fields
  if (updates.bikeId !== undefined) {
    if (isNaN(parseInt(updates.bikeId)) || parseInt(updates.bikeId) < 1) {
      errors.push('Bike ID must be a positive integer');
    } else {
      updates.bikeId = parseInt(updates.bikeId);
    }
  }

  if (updates.renterId !== undefined) {
    if (isNaN(parseInt(updates.renterId)) || parseInt(updates.renterId) < 1) {
      errors.push('Renter ID must be a positive integer');
    } else {
      updates.renterId = parseInt(updates.renterId);
    }
  }

  if (updates.startDate !== undefined) {
    if (!isValidDate(updates.startDate)) {
      errors.push('Start date must be in YYYY-MM-DD format');
    } else {
      const start = new Date(updates.startDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (start < today) {
        errors.push('Start date cannot be in the past');
      }
    }
  }

  if (updates.endDate !== undefined) {
    if (!isValidDate(updates.endDate)) {
      errors.push('End date must be in YYYY-MM-DD format');
    }
  }

  // Validate date relationship if both are provided
  if (updates.startDate && updates.endDate) {
    const start = new Date(updates.startDate);
    const end = new Date(updates.endDate);

    if (end <= start) {
      errors.push('End date must be after start date');
    }
  }

  if (updates.duration !== undefined) {
    if (isNaN(parseInt(updates.duration)) || parseInt(updates.duration) < 1) {
      errors.push('Duration must be a positive integer');
    } else {
      updates.duration = parseInt(updates.duration);
    }
  }

  if (updates.totalCost !== undefined) {
    if (isNaN(parseFloat(updates.totalCost)) || parseFloat(updates.totalCost) < 0) {
      errors.push('Total cost must be a non-negative number');
    } else {
      updates.totalCost = parseFloat(updates.totalCost);
    }
  }

  if (updates.status !== undefined) {
    if (!['pending', 'confirmed', 'active', 'completed', 'cancelled'].includes(updates.status)) {
      errors.push('Status must be one of: pending, confirmed, active, completed, cancelled');
    }
  }

  if (updates.pickupLocation !== undefined) {
    if (typeof updates.pickupLocation !== 'string' || updates.pickupLocation.trim().length === 0) {
      errors.push('Pickup location must be a non-empty string');
    }
  }

  if (updates.returnLocation !== undefined) {
    if (typeof updates.returnLocation !== 'string') {
      errors.push('Return location must be a string');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

const validateLeaseQuery = (req, res, next) => {
  const { status, bikeId, renterId, startDateFrom, startDateTo, limit, offset } = req.query;
  const errors = [];

  if (status && !['pending', 'confirmed', 'active', 'completed', 'cancelled'].includes(status)) {
    errors.push('Status filter must be one of: pending, confirmed, active, completed, cancelled');
  }

  if (bikeId && (isNaN(parseInt(bikeId)) || parseInt(bikeId) < 1)) {
    errors.push('Bike ID filter must be a positive integer');
  }

  if (renterId && (isNaN(parseInt(renterId)) || parseInt(renterId) < 1)) {
    errors.push('Renter ID filter must be a positive integer');
  }

  if (startDateFrom && !isValidDate(startDateFrom)) {
    errors.push('Start date from filter must be in YYYY-MM-DD format');
  }

  if (startDateTo && !isValidDate(startDateTo)) {
    errors.push('Start date to filter must be in YYYY-MM-DD format');
  }

  if (limit && (isNaN(parseInt(limit)) || parseInt(limit) < 1 || parseInt(limit) > 100)) {
    errors.push('Limit must be between 1 and 100');
  }

  if (offset && (isNaN(parseInt(offset)) || parseInt(offset) < 0)) {
    errors.push('Offset must be a non-negative number');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Query validation failed',
      details: errors
    });
  }

  // Convert string values to appropriate types
  if (req.query.bikeId) {
    req.query.bikeId = parseInt(req.query.bikeId);
  }
  
  if (req.query.renterId) {
    req.query.renterId = parseInt(req.query.renterId);
  }
  
  if (req.query.limit) {
    req.query.limit = parseInt(req.query.limit);
  }
  
  if (req.query.offset) {
    req.query.offset = parseInt(req.query.offset);
  }

  next();
};

const validateLeaseId = (req, res, next) => {
  const { id } = req.params;
  
  if (!id || isNaN(parseInt(id)) || parseInt(id) < 1) {
    return res.status(400).json({
      error: 'Invalid lease ID',
      details: ['ID must be a positive integer']
    });
  }

  req.params.id = parseInt(id);
  next();
};

// Helper function to validate date format (YYYY-MM-DD)
function isValidDate(dateString) {
  if (typeof dateString !== 'string') return false;
  
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;
  
  const date = new Date(dateString);
  const timestamp = date.getTime();
  
  if (typeof timestamp !== 'number' || Number.isNaN(timestamp)) return false;
  
  return dateString === date.toISOString().split('T')[0];
}

export {
  validateLeaseCreate,
  validateLeaseUpdate,
  validateLeasePatch,
  validateLeaseQuery,
  validateLeaseId
};
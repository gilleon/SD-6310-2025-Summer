// validations/bikes.validation.js
// Input validation schemas for bike operations

const validateBikeCreate = (req, res, next) => {
  const { name, type, brand, model, pricePerDay, pricePerWeek, pricePerMonth, city, state, zip } = req.body;
  const errors = [];

  // Required fields
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required and must be a non-empty string');
  }

  if (!type || !['road', 'mountain', 'hybrid', 'electric'].includes(type)) {
    errors.push('Type must be one of: road, mountain, hybrid, electric');
  }

  if (!brand || typeof brand !== 'string' || brand.trim().length === 0) {
    errors.push('Brand is required and must be a non-empty string');
  }

  if (!model || typeof model !== 'string' || model.trim().length === 0) {
    errors.push('Model is required and must be a non-empty string');
  }

  // Pricing validation
  if (pricePerDay === undefined || pricePerDay === null || isNaN(pricePerDay) || pricePerDay < 0) {
    errors.push('Price per day must be a non-negative number');
  }

  if (pricePerWeek === undefined || pricePerWeek === null || isNaN(pricePerWeek) || pricePerWeek < 0) {
    errors.push('Price per week must be a non-negative number');
  }

  if (pricePerMonth === undefined || pricePerMonth === null || isNaN(pricePerMonth) || pricePerMonth < 0) {
    errors.push('Price per month must be a non-negative number');
  }

  // Location validation
  if (!city || typeof city !== 'string' || city.trim().length === 0) {
    errors.push('City is required and must be a non-empty string');
  }

  if (!state || typeof state !== 'string' || state.length !== 2) {
    errors.push('State must be a 2-character state code');
  }

  if (!zip || typeof zip !== 'string' || !/^\d{5}(-\d{4})?$/.test(zip)) {
    errors.push('ZIP code must be in format 12345 or 12345-6789');
  }

  // Optional fields validation
  if (req.body.description && typeof req.body.description !== 'string') {
    errors.push('Description must be a string');
  }

  if (req.body.imageUrl && (typeof req.body.imageUrl !== 'string' || !isValidUrl(req.body.imageUrl))) {
    errors.push('Image URL must be a valid URL');
  }

  if (req.body.available !== undefined && typeof req.body.available !== 'boolean') {
    errors.push('Available must be a boolean');
  }

  if (req.body.features && (!Array.isArray(req.body.features) || !req.body.features.every(f => typeof f === 'string'))) {
    errors.push('Features must be an array of strings');
  }

  if (req.body.specifications && (typeof req.body.specifications !== 'object' || Array.isArray(req.body.specifications))) {
    errors.push('Specifications must be an object');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

const validateBikeUpdate = (req, res, next) => {
  // For PUT (full update), require all fields like create
  return validateBikeCreate(req, res, next);
};

const validateBikePatch = (req, res, next) => {
  const updates = req.body;
  const errors = [];

  // At least one field must be provided
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      error: 'At least one field must be provided for update'
    });
  }

  // Validate only provided fields
  if (updates.name !== undefined) {
    if (typeof updates.name !== 'string' || updates.name.trim().length === 0) {
      errors.push('Name must be a non-empty string');
    }
  }

  if (updates.type !== undefined) {
    if (!['road', 'mountain', 'hybrid', 'electric'].includes(updates.type)) {
      errors.push('Type must be one of: road, mountain, hybrid, electric');
    }
  }

  if (updates.brand !== undefined) {
    if (typeof updates.brand !== 'string' || updates.brand.trim().length === 0) {
      errors.push('Brand must be a non-empty string');
    }
  }

  if (updates.model !== undefined) {
    if (typeof updates.model !== 'string' || updates.model.trim().length === 0) {
      errors.push('Model must be a non-empty string');
    }
  }

  if (updates.pricePerDay !== undefined) {
    if (isNaN(updates.pricePerDay) || updates.pricePerDay < 0) {
      errors.push('Price per day must be a non-negative number');
    }
  }

  if (updates.pricePerWeek !== undefined) {
    if (isNaN(updates.pricePerWeek) || updates.pricePerWeek < 0) {
      errors.push('Price per week must be a non-negative number');
    }
  }

  if (updates.pricePerMonth !== undefined) {
    if (isNaN(updates.pricePerMonth) || updates.pricePerMonth < 0) {
      errors.push('Price per month must be a non-negative number');
    }
  }

  if (updates.city !== undefined) {
    if (typeof updates.city !== 'string' || updates.city.trim().length === 0) {
      errors.push('City must be a non-empty string');
    }
  }

  if (updates.state !== undefined) {
    if (typeof updates.state !== 'string' || updates.state.length !== 2) {
      errors.push('State must be a 2-character state code');
    }
  }

  if (updates.zip !== undefined) {
    if (typeof updates.zip !== 'string' || !/^\d{5}(-\d{4})?$/.test(updates.zip)) {
      errors.push('ZIP code must be in format 12345 or 12345-6789');
    }
  }

  if (updates.description !== undefined && typeof updates.description !== 'string') {
    errors.push('Description must be a string');
  }

  if (updates.imageUrl !== undefined && (typeof updates.imageUrl !== 'string' || !isValidUrl(updates.imageUrl))) {
    errors.push('Image URL must be a valid URL');
  }

  if (updates.available !== undefined && typeof updates.available !== 'boolean') {
    errors.push('Available must be a boolean');
  }

  if (updates.features !== undefined && (!Array.isArray(updates.features) || !updates.features.every(f => typeof f === 'string'))) {
    errors.push('Features must be an array of strings');
  }

  if (updates.specifications !== undefined && (typeof updates.specifications !== 'object' || Array.isArray(updates.specifications))) {
    errors.push('Specifications must be an object');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

const validateBikeQuery = (req, res, next) => {
  const { type, available, maxPricePerDay, limit, offset } = req.query;
  const errors = [];

  if (type && !['road', 'mountain', 'hybrid', 'electric'].includes(type)) {
    errors.push('Type filter must be one of: road, mountain, hybrid, electric');
  }

  if (available && !['true', 'false'].includes(available.toLowerCase())) {
    errors.push('Available filter must be true or false');
  }

  if (maxPricePerDay && (isNaN(maxPricePerDay) || parseFloat(maxPricePerDay) < 0)) {
    errors.push('Max price per day must be a non-negative number');
  }

  if (limit && (isNaN(limit) || parseInt(limit) < 1 || parseInt(limit) > 100)) {
    errors.push('Limit must be between 1 and 100');
  }

  if (offset && (isNaN(offset) || parseInt(offset) < 0)) {
    errors.push('Offset must be a non-negative number');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Query validation failed',
      details: errors
    });
  }

  // Convert string values to appropriate types
  if (req.query.available) {
    req.query.available = req.query.available.toLowerCase() === 'true';
  }
  
  if (req.query.maxPricePerDay) {
    req.query.maxPricePerDay = parseFloat(req.query.maxPricePerDay);
  }
  
  if (req.query.limit) {
    req.query.limit = parseInt(req.query.limit);
  }
  
  if (req.query.offset) {
    req.query.offset = parseInt(req.query.offset);
  }

  next();
};

const validateBikeId = (req, res, next) => {
  const { id } = req.params;
  
  if (!id || isNaN(parseInt(id)) || parseInt(id) < 1) {
    return res.status(400).json({
      error: 'Invalid bike ID',
      details: ['ID must be a positive integer']
    });
  }

  req.params.id = parseInt(id);
  next();
};

// Helper function to validate URLs
function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Invalid URL:', string, error);
    }
    return false;
  }
}

export {
  validateBikeCreate,
  validateBikeUpdate,
  validateBikePatch,
  validateBikeQuery,
  validateBikeId
};
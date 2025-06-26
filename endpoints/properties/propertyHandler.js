
const handleGetProperties = async (req, res, db) => {
  try {
    const { 
      status, 
      min_price, 
      max_price, 
      property_type, 
      bedrooms,
      bathrooms 
    } = req.query;
    
    let query = `
      SELECT 
        p.id,
        p.address,
        p.city,
        p.state,
        p.zip_code,
        p.property_type,
        p.bedrooms,
        p.bathrooms,
        p.square_feet,
        p.listing_price,
        p.listing_status,
        p.listing_date,
        p.description
      FROM properties p
      WHERE 1=1
    `;
    
    const params = [];
    let paramIndex = 1;
    
    if (status) {
      query += ` AND p.listing_status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }
    
    if (min_price) {
      query += ` AND p.listing_price >= $${paramIndex}`;
      params.push(parseFloat(min_price)); // Changed from parseInt to parseFloat
      paramIndex++;
    }
    
    if (max_price) {
      query += ` AND p.listing_price <= $${paramIndex}`;
      params.push(parseFloat(max_price)); // Changed from parseInt to parseFloat
      paramIndex++;
    }
    
    if (property_type) {
      query += ` AND p.property_type = $${paramIndex}`;
      params.push(property_type);
      paramIndex++;
    }
    
    if (bedrooms) {
      query += ` AND p.bedrooms >= $${paramIndex}`;
      params.push(parseInt(bedrooms));
      paramIndex++;
    }
    
    if (bathrooms) {
      query += ` AND p.bathrooms >= $${paramIndex}`;
      params.push(parseFloat(bathrooms));
      paramIndex++;
    }
    
    query += ' ORDER BY p.listing_date DESC';
    
    const properties = await db.any(query, params);
    res.status(200).json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch properties'
    });
  }
};

const handleGetProperty = async (req, res, db) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid property ID is required'
      });
    }
    
    const query = `
      SELECT 
        p.*,
        COALESCE(
          json_agg(
            json_build_object(
              'inquiry_id', pi.id,
              'inquiry_type', pi.inquiry_type,
              'inquiry_date', pi.inquiry_date,
              'lead_id', pi.lead_id,
              'lead_name', l.first_name || ' ' || l.last_name,
              'lead_email', l.email
            )
          ) FILTER (WHERE pi.id IS NOT NULL), 
          '[]'
        ) as inquiries
      FROM properties p
      LEFT JOIN property_inquiries pi ON p.id = pi.property_id
      LEFT JOIN leads l ON pi.lead_id = l.id
      WHERE p.id = $1
      GROUP BY p.id
    `;
    
    const property = await db.oneOrNone(query, [parseInt(id)]);
    
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error('Error fetching property:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch property'
    });
  }
};

const handlePostProperty = async (req, res, db) => {
  try {
    const {
      address,
      city,
      state,
      zip_code,
      property_type,
      bedrooms,
      bathrooms,
      square_feet,
      listing_price,
      listing_status = 'active',
      description
    } = req.body;
    
    if (!address || !city || !state || !zip_code || !listing_price) {
      return res.status(400).json({
        success: false,
        message: 'Address, city, state, zip code, and listing price are required'
      });
    }
    
    if (listing_price <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Listing price must be greater than 0'
      });
    }
    
    const query = `
      INSERT INTO properties (
        address, city, state, zip_code, property_type, 
        bedrooms, bathrooms, square_feet, listing_price, 
        listing_status, description, listing_date
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, CURRENT_DATE)
      RETURNING *
    `;
    
    const newProperty = await db.one(query, [
      address.trim(),
      city.trim(),
      state.trim(),
      zip_code.trim(),
      property_type?.trim() || null,
      bedrooms ? parseInt(bedrooms) : null,
      bathrooms ? parseFloat(bathrooms) : null,
      square_feet ? parseInt(square_feet) : null,
      parseInt(listing_price),
      listing_status,
      description?.trim() || null
    ]);
    
    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: newProperty
    });
  } catch (error) {
    console.error('Error creating property:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create property'
    });
  }
};

const handlePutProperty = async (req, res, db) => {
  try {
    const { id } = req.params;
    const {
      address,
      city,
      state,
      zip_code,
      property_type,
      bedrooms,
      bathrooms,
      square_feet,
      listing_price,
      listing_status,
      description
    } = req.body;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid property ID is required'
      });
    }
    
    if (!address || !city || !state || !zip_code || !listing_price) {
      return res.status(400).json({
        success: false,
        message: 'Address, city, state, zip code, and listing price are required'
      });
    }
    
    const query = `
      UPDATE properties 
      SET 
        address = $1,
        city = $2,
        state = $3,
        zip_code = $4,
        property_type = $5,
        bedrooms = $6,
        bathrooms = $7,
        square_feet = $8,
        listing_price = $9,
        listing_status = $10,
        description = $11
      WHERE id = $12
      RETURNING *
    `;
    
    const updatedProperty = await db.oneOrNone(query, [
      address.trim(),
      city.trim(),
      state.trim(),
      zip_code.trim(),
      property_type?.trim() || null,
      bedrooms ? parseInt(bedrooms) : null,
      bathrooms ? parseFloat(bathrooms) : null,
      square_feet ? parseInt(square_feet) : null,
      parseFloat(listing_price), // Changed to parseFloat
      listing_status || 'active',
      description?.trim() || null,
      parseInt(id)
    ]);
    
    if (!updatedProperty) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      data: updatedProperty
    });
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update property'
    });
  }
};

const handlePatchProperty = async (req, res, db) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid property ID is required'
      });
    }
    
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one field must be provided for update'
      });
    }
    
    const allowedFields = [
      'address', 'city', 'state', 'zip_code', 'property_type',
      'bedrooms', 'bathrooms', 'square_feet', 'listing_price',
      'listing_status', 'description'
    ];
    const setClause = [];
    const params = [];
    let paramIndex = 1;
    
    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        setClause.push(`${key} = $${paramIndex}`);
        params.push(value);
        paramIndex++;
      }
    }
    
    if (setClause.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update'
      });
    }
    
    // Remove the updated_at line since the column doesn't exist
    params.push(parseInt(id));
    
    const query = `
      UPDATE properties 
      SET ${setClause.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;
    
    const updatedProperty = await db.oneOrNone(query, params);
    
    if (!updatedProperty) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      data: updatedProperty
    });
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update property'
    });
  }
};

const handleDeleteProperty = async (req, res, db) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid property ID is required'
      });
    }

    const result = await db.tx(async t => {
      await t.none('DELETE FROM property_inquiries WHERE property_id = $1', [parseInt(id)]);

      const deletedProperty = await t.oneOrNone(
        'DELETE FROM properties WHERE id = $1 RETURNING *',
        [parseInt(id)]
      );
      
      return deletedProperty;
    });
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Property and related inquiries deleted successfully',
      data: result
    });
  } catch (error) {
    console.error('Error deleting property:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete property'
    });
  }
};

export {
  handleGetProperties,
  handleGetProperty,
  handlePostProperty,
  handlePutProperty,
  handlePatchProperty,
  handleDeleteProperty
};
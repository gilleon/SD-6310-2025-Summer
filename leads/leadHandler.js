const handleGetLeads = async (req, res, db) => {
  try {
    const { 
        status, 
        budget_min, 
        budget_max 
    } = req.query;
    
    let query = `
      SELECT 
        l.id,
        l.first_name,
        l.last_name,
        l.email,
        l.phone,
        l.lead_source,
        l.lead_status,
        l.budget_min,
        l.budget_max,
        l.created_date as created_at,
        l.last_contact_date as updated_at
      FROM leads l
      WHERE 1=1
    `;
    
    const params = [];
    let paramIndex = 1;
    
    if (status) {
      query += ` AND l.lead_status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }
    
    if (budget_min) {
      const budgetMinValue = parseInt(budget_min);
      if (!isNaN(budgetMinValue)) {
        query += ` AND (l.budget_min IS NULL OR l.budget_min >= $${paramIndex})`;
        params.push(budgetMinValue);
        paramIndex++;
      }
    }
    
    if (budget_max) {
      const budgetMaxValue = parseInt(budget_max);
      if (!isNaN(budgetMaxValue)) {
        query += ` AND (l.budget_max IS NULL OR l.budget_max <= $${paramIndex})`;
        params.push(budgetMaxValue);
        paramIndex++;
      }
    }
    
    query += ' ORDER BY l.created_date DESC';
    
    const leads = await db.any(query, params);
    res.status(200).json({
      success: true,
      count: leads.length,
      data: leads
    });
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch leads'
    });
  }
};

const handleGetLead = async (req, res, db) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid lead ID is required'
      });
    }
    
    const query = `
      SELECT 
        l.*,
        l.created_date as created_at,
        l.last_contact_date as updated_at,
        COALESCE(
          json_agg(
            json_build_object(
              'inquiry_id', pi.id,
              'inquiry_type', pi.inquiry_type,
              'inquiry_date', pi.inquiry_date,
              'property_id', pi.property_id
            )
          ) FILTER (WHERE pi.id IS NOT NULL), 
          '[]'::json
        ) as inquiries
      FROM leads l
      LEFT JOIN property_inquiries pi ON l.id = pi.lead_id
      WHERE l.id = $1
      GROUP BY l.id
    `;
    
    const lead = await db.oneOrNone(query, [parseInt(id)]);
    
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: lead
    });
  } catch (error) {
    console.error('Error fetching lead:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch lead'
    });
  }
};

const handlePostLead = async (req, res, db) => {
  try {
    const { 
      first_name, 
      last_name, 
      email, 
      phone, 
      lead_source = 'website',
      lead_status = 'new', 
      budget_min, 
      budget_max 
    } = req.body;
    
    if (!first_name || !last_name || !email) {
      return res.status(400).json({
        success: false,
        message: 'First name, last name, and email are required'
      });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Valid email address is required'
      });
    }
    
    if (phone && phone.trim()) {
      const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
      if (!phoneRegex.test(phone.trim())) {
        return res.status(400).json({
          success: false,
          message: 'Phone number must be at least 10 digits and contain only numbers, spaces, hyphens, parentheses, or plus sign'
        });
      }
    }
    
    const parsedBudgetMin = budget_min ? parseInt(budget_min) : null;
    const parsedBudgetMax = budget_max ? parseInt(budget_max) : null;
    
    if (budget_min && isNaN(parsedBudgetMin)) {
      return res.status(400).json({
        success: false,
        message: 'Budget minimum must be a valid number'
      });
    }
    
    if (budget_max && isNaN(parsedBudgetMax)) {
      return res.status(400).json({
        success: false,
        message: 'Budget maximum must be a valid number'
      });
    }
    
    if (parsedBudgetMin && parsedBudgetMax && parsedBudgetMin > parsedBudgetMax) {
      return res.status(400).json({
        success: false,
        message: 'Budget minimum cannot be greater than budget maximum'
      });
    }
    
    const query = `
      INSERT INTO leads (first_name, last_name, email, phone, lead_source, lead_status, budget_min, budget_max)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *, created_date as created_at, last_contact_date as updated_at
    `;
    
    const newLead = await db.one(query, [
      first_name.trim(),
      last_name.trim(),
      email.trim().toLowerCase(),
      phone?.trim() || null,
      lead_source,
      lead_status,
      parsedBudgetMin,
      parsedBudgetMax
    ]);
    
    res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      data: newLead
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Lead with this email already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Failed to create lead'
    });
  }
};

const handlePutLead = async (req, res, db) => {
  try {
    const { id } = req.params;
    const { 
      first_name, 
      last_name, 
      email, 
      phone, 
      lead_source,
      lead_status, 
      budget_min, 
      budget_max 
    } = req.body;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid lead ID is required'
      });
    }
    
    if (!first_name || !last_name || !email || !lead_status || !lead_source) {
      return res.status(400).json({
        success: false,
        message: 'First name, last name, email, lead source, and lead status are required for PUT'
      });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Valid email address is required'
      });
    }
    
    if (phone && phone.trim()) {
      const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
      if (!phoneRegex.test(phone.trim())) {
        return res.status(400).json({
          success: false,
          message: 'Phone number must be at least 10 digits and contain only numbers, spaces, hyphens, parentheses, or plus sign'
        });
      }
    }
    
    const parsedBudgetMin = budget_min ? parseInt(budget_min) : null;
    const parsedBudgetMax = budget_max ? parseInt(budget_max) : null;
    
    if (budget_min && isNaN(parsedBudgetMin)) {
      return res.status(400).json({
        success: false,
        message: 'Budget minimum must be a valid number'
      });
    }
    
    if (budget_max && isNaN(parsedBudgetMax)) {
      return res.status(400).json({
        success: false,
        message: 'Budget maximum must be a valid number'
      });
    }
    
    if (parsedBudgetMin && parsedBudgetMax && parsedBudgetMin > parsedBudgetMax) {
      return res.status(400).json({
        success: false,
        message: 'Budget minimum cannot be greater than budget maximum'
      });
    }
    
    const query = `
      UPDATE leads 
      SET 
        first_name = $1,
        last_name = $2,
        email = $3,
        phone = $4,
        lead_source = $5,
        lead_status = $6,
        budget_min = $7,
        budget_max = $8,
        last_contact_date = CURRENT_TIMESTAMP
      WHERE id = $9
      RETURNING *, created_date as created_at, last_contact_date as updated_at
    `;
    
    const updatedLead = await db.oneOrNone(query, [
      first_name.trim(),
      last_name.trim(),
      email.trim().toLowerCase(),
      phone?.trim() || null,
      lead_source,
      lead_status,
      parsedBudgetMin,
      parsedBudgetMax,
      parseInt(id)
    ]);
    
    if (!updatedLead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Lead updated successfully',
      data: updatedLead
    });
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update lead'
    });
  }
};

const handlePatchLead = async (req, res, db) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid lead ID is required'
      });
    }
    
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one field must be provided for update'
      });
    }
    
    const allowedFields = ['first_name', 'last_name', 'email', 'phone', 'lead_source', 'lead_status', 'budget_min', 'budget_max'];
    const setClause = [];
    const params = [];
    let paramIndex = 1;
    
    let budgetMin = null;
    let budgetMax = null;
    
    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        if (key === 'email') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            return res.status(400).json({
              success: false,
              message: 'Valid email address is required'
            });
          }
        }
        
        if (key === 'phone' && value && value.trim()) {
          const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
          if (!phoneRegex.test(value.trim())) {
            return res.status(400).json({
              success: false,
              message: 'Phone number must be at least 10 digits and contain only numbers, spaces, hyphens, parentheses, or plus sign'
            });
          }
        }
        
        if ((key === 'budget_min' || key === 'budget_max') && value !== null) {
          const numValue = parseInt(value);
          if (isNaN(numValue)) {
            return res.status(400).json({
              success: false,
              message: `${key} must be a valid number`
            });
          }
          if (key === 'budget_min') budgetMin = numValue;
          if (key === 'budget_max') budgetMax = numValue;
          setClause.push(`${key} = $${paramIndex}`);
          params.push(numValue);
        } else {
          setClause.push(`${key} = $${paramIndex}`);
          params.push(value);
        }
        paramIndex++;
      }
    }
    
    if (budgetMin && budgetMax && budgetMin > budgetMax) {
      return res.status(400).json({
        success: false,
        message: 'Budget minimum cannot be greater than budget maximum'
      });
    }
    
    if (setClause.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update'
      });
    }
    
    setClause.push(`last_contact_date = CURRENT_TIMESTAMP`);
    params.push(parseInt(id));
    
    const query = `
      UPDATE leads 
      SET ${setClause.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *, created_date as created_at, last_contact_date as updated_at
    `;
    
    const updatedLead = await db.oneOrNone(query, params);
    
    if (!updatedLead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Lead updated successfully',
      data: updatedLead
    });
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update lead'
    });
  }
};

const handleDeleteLead = async (req, res, db) => {
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Valid lead ID is required'
      });
    }

    const result = await db.tx(async t => {
      await t.none('DELETE FROM property_inquiries WHERE lead_id = $1', [parseInt(id)]);
      
      const deletedLead = await t.oneOrNone(
        'DELETE FROM leads WHERE id = $1 RETURNING *, created_date as created_at, last_contact_date as updated_at',
        [parseInt(id)]
      );
      
      return deletedLead;
    });
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Lead and related inquiries deleted successfully',
      data: result
    });
  } catch (error) {
    console.error('Error deleting lead:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete lead'
    });
  }
};

export {
  handleGetLeads,
  handleGetLead,
  handlePostLead,
  handlePutLead,
  handlePatchLead,
  handleDeleteLead
};
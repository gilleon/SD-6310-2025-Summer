// controllers/leases.controller.js
// HTTP request handlers for lease operations

class LeaseController {
  constructor(leaseService) {
    this.leaseService = leaseService;
  }

  // GET /api/leases - Get all leases with filtering
  getAllLeases = async (req, res) => {
    try {
      const filters = {
        status: req.query.status,
        bikeId: req.query.bikeId,
        renterId: req.query.renterId,
        startDateFrom: req.query.startDateFrom,
        startDateTo: req.query.startDateTo,
        limit: req.query.limit,
        offset: req.query.offset
      };

      // Remove undefined values
      Object.keys(filters).forEach(key => {
        if (filters[key] === undefined) {
          delete filters[key];
        }
      });

      const leases = await this.leaseService.getAllLeases(filters);
      
      res.json({
        success: true,
        data: leases,
        count: leases.length,
        filters: filters
      });
    } catch (error) {
      console.error('Error fetching leases:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to fetch leases'
      });
    }
  };

  // GET /api/leases/:id - Get single lease
  getLeaseById = async (req, res) => {
    try {
      const { id } = req.params;
      const lease = await this.leaseService.getLeaseById(id);

      if (!lease) {
        return res.status(404).json({
          error: 'Lease not found',
          message: `No lease found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: lease
      });
    } catch (error) {
      console.error('Error fetching lease:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to fetch lease'
      });
    }
  };

  // POST /api/leases - Create new lease
  createLease = async (req, res) => {
    try {
      const leaseData = req.body;
      
      // Calculate total cost if not provided
      if (!leaseData.totalCost && leaseData.bikeId && leaseData.duration) {
        try {
          leaseData.totalCost = await this.leaseService.calculateLeaseCost(
            leaseData.bikeId, 
            leaseData.duration
          );
        } catch (calcError) {
          return res.status(400).json({
            error: 'Invalid bike ID',
            message: 'Could not calculate cost - bike not found'
          });
        }
      }

      const newLease = await this.leaseService.createLease(leaseData);

      res.status(201).json({
        success: true,
        data: newLease,
        message: 'Lease created successfully'
      });
    } catch (error) {
      console.error('Error creating lease:', error);
      
      // Handle specific errors
      if (error.message === 'Bike is not available for the selected dates') {
        return res.status(409).json({
          error: 'Conflict',
          message: error.message
        });
      }

      if (error.code === '23503') { // Foreign key constraint violation
        return res.status(400).json({
          error: 'Invalid reference',
          message: 'Invalid bike ID or renter ID provided'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to create lease'
      });
    }
  };

  // PUT /api/leases/:id - Full update lease
  updateLease = async (req, res) => {
    try {
      const { id } = req.params;
      const leaseData = req.body;
      
      // Calculate total cost if not provided but duration/bike changed
      if (!leaseData.totalCost && leaseData.bikeId && leaseData.duration) {
        try {
          leaseData.totalCost = await this.leaseService.calculateLeaseCost(
            leaseData.bikeId, 
            leaseData.duration
          );
        } catch (calcError) {
          return res.status(400).json({
            error: 'Invalid bike ID',
            message: 'Could not calculate cost - bike not found'
          });
        }
      }
      
      const updatedLease = await this.leaseService.updateLease(id, leaseData);

      if (!updatedLease) {
        return res.status(404).json({
          error: 'Lease not found',
          message: `No lease found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: updatedLease,
        message: 'Lease updated successfully'
      });
    } catch (error) {
      console.error('Error updating lease:', error);
      
      if (error.message === 'Bike is not available for the selected dates') {
        return res.status(409).json({
          error: 'Conflict',
          message: error.message
        });
      }

      if (error.code === '23503') {
        return res.status(400).json({
          error: 'Invalid reference',
          message: 'Invalid bike ID or renter ID provided'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to update lease'
      });
    }
  };

  // PATCH /api/leases/:id - Partial update lease
  patchLease = async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      const updatedLease = await this.leaseService.patchLease(id, updates);

      if (!updatedLease) {
        return res.status(404).json({
          error: 'Lease not found',
          message: `No lease found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: updatedLease,
        message: 'Lease updated successfully'
      });
    } catch (error) {
      console.error('Error patching lease:', error);

      if (error.message === 'No valid fields to update') {
        return res.status(400).json({
          error: 'Bad request',
          message: error.message
        });
      }

      if (error.message === 'Bike is not available for the selected dates') {
        return res.status(409).json({
          error: 'Conflict',
          message: error.message
        });
      }

      if (error.message === 'Lease not found') {
        return res.status(404).json({
          error: 'Not found',
          message: error.message
        });
      }

      if (error.code === '23503') {
        return res.status(400).json({
          error: 'Invalid reference',
          message: 'Invalid bike ID or renter ID provided'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to update lease'
      });
    }
  };

  // DELETE /api/leases/:id - Delete lease
  deleteLease = async (req, res) => {
    try {
      const { id } = req.params;
      
      const result = await this.leaseService.deleteLease(id);

      if (!result) {
        return res.status(404).json({
          error: 'Lease not found',
          message: `No lease found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: result,
        message: 'Lease deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting lease:', error);

      if (error.message === 'Cannot delete confirmed or active leases') {
        return res.status(409).json({
          error: 'Conflict',
          message: 'Cannot delete confirmed or active leases'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to delete lease'
      });
    }
  };

  // GET /api/leases/bike/:bikeId - Get leases for specific bike
  getLeasesByBike = async (req, res) => {
    try {
      const { bikeId } = req.params;
      
      if (!bikeId || isNaN(parseInt(bikeId)) || parseInt(bikeId) < 1) {
        return res.status(400).json({
          error: 'Invalid bike ID',
          message: 'Bike ID must be a positive integer'
        });
      }

      const leases = await this.leaseService.getLeasesByBike(parseInt(bikeId));
      
      res.json({
        success: true,
        data: leases,
        count: leases.length,
        bikeId: parseInt(bikeId)
      });
    } catch (error) {
      console.error('Error fetching leases by bike:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to fetch leases for bike'
      });
    }
  };

  // GET /api/leases/renter/:renterId - Get leases for specific renter
  getLeasesByRenter = async (req, res) => {
    try {
      const { renterId } = req.params;
      
      if (!renterId || isNaN(parseInt(renterId)) || parseInt(renterId) < 1) {
        return res.status(400).json({
          error: 'Invalid renter ID',
          message: 'Renter ID must be a positive integer'
        });
      }

      const leases = await this.leaseService.getLeasesByRenter(parseInt(renterId));
      
      res.json({
        success: true,
        data: leases,
        count: leases.length,
        renterId: parseInt(renterId)
      });
    } catch (error) {
      console.error('Error fetching leases by renter:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to fetch leases for renter'
      });
    }
  };
}

export default LeaseController;
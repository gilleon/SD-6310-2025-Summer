// controllers/bikes.controller.js
// HTTP request handlers for bike operations

class BikeController {
  constructor(bikeService) {
    this.bikeService = bikeService;
  }

  // GET /api/bikes - Get all bikes with filtering
  getAllBikes = async (req, res) => {
    try {
      const filters = {
        type: req.query.type,
        available: req.query.available,
        brand: req.query.brand,
        maxPricePerDay: req.query.maxPricePerDay,
        searchTerm: req.query.searchTerm,
        limit: req.query.limit,
        offset: req.query.offset
      };

      // Remove undefined values
      Object.keys(filters).forEach(key => {
        if (filters[key] === undefined) {
          delete filters[key];
        }
      });

      const bikes = await this.bikeService.getAllBikes(filters);
      
      res.json({
        success: true,
        data: bikes,
        count: bikes.length,
        filters: filters
      });
    } catch (error) {
      console.error('Error fetching bikes:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to fetch bikes'
      });
    }
  };

  // GET /api/bikes/:id - Get single bike
  getBikeById = async (req, res) => {
    try {
      const { id } = req.params;
      const bike = await this.bikeService.getBikeById(id);

      if (!bike) {
        return res.status(404).json({
          error: 'Bike not found',
          message: `No bike found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: bike
      });
    } catch (error) {
      console.error('Error fetching bike:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to fetch bike'
      });
    }
  };

  // POST /api/bikes - Create new bike
  createBike = async (req, res) => {
    try {
      const bikeData = req.body;
      const newBike = await this.bikeService.createBike(bikeData);

      res.status(201).json({
        success: true,
        data: newBike,
        message: 'Bike created successfully'
      });
    } catch (error) {
      console.error('Error creating bike:', error);
      
      // Handle specific database errors
      if (error.code === '23505') { // Unique constraint violation
        return res.status(409).json({
          error: 'Conflict',
          message: 'A bike with similar details already exists'
        });
      }

      if (error.code === '23503') { // Foreign key constraint violation
        return res.status(400).json({
          error: 'Invalid reference',
          message: 'Invalid owner ID provided'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to create bike'
      });
    }
  };

  // PUT /api/bikes/:id - Full update bike
  updateBike = async (req, res) => {
    try {
      const { id } = req.params;
      const bikeData = req.body;
      
      const updatedBike = await this.bikeService.updateBike(id, bikeData);

      if (!updatedBike) {
        return res.status(404).json({
          error: 'Bike not found',
          message: `No bike found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: updatedBike,
        message: 'Bike updated successfully'
      });
    } catch (error) {
      console.error('Error updating bike:', error);
      
      if (error.code === '23505') {
        return res.status(409).json({
          error: 'Conflict',
          message: 'A bike with similar details already exists'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to update bike'
      });
    }
  };

  // PATCH /api/bikes/:id - Partial update bike
  patchBike = async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      const updatedBike = await this.bikeService.patchBike(id, updates);

      if (!updatedBike) {
        return res.status(404).json({
          error: 'Bike not found',
          message: `No bike found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: updatedBike,
        message: 'Bike updated successfully'
      });
    } catch (error) {
      console.error('Error patching bike:', error);

      if (error.message === 'No valid fields to update') {
        return res.status(400).json({
          error: 'Bad request',
          message: error.message
        });
      }

      if (error.code === '23505') {
        return res.status(409).json({
          error: 'Conflict',
          message: 'A bike with similar details already exists'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to update bike'
      });
    }
  };

  // DELETE /api/bikes/:id - Delete bike
  deleteBike = async (req, res) => {
    try {
      const { id } = req.params;
      
      const result = await this.bikeService.deleteBike(id);

      if (!result) {
        return res.status(404).json({
          error: 'Bike not found',
          message: `No bike found with ID ${id}`
        });
      }

      res.json({
        success: true,
        data: result,
        message: 'Bike deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting bike:', error);

      if (error.message === 'Cannot delete bike with active bookings') {
        return res.status(409).json({
          error: 'Conflict',
          message: 'Cannot delete bike with active bookings'
        });
      }

      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to delete bike'
      });
    }
  };

  // GET /api/bikes/:id/availability - Check bike availability
  checkAvailability = async (req, res) => {
    try {
      const { id } = req.params;
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        return res.status(400).json({
          error: 'Bad request',
          message: 'Both startDate and endDate are required'
        });
      }

      // Validate dates
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        return res.status(400).json({
          error: 'Bad request',
          message: 'Invalid date format. Use YYYY-MM-DD'
        });
      }

      if (start >= end) {
        return res.status(400).json({
          error: 'Bad request',
          message: 'End date must be after start date'
        });
      }

      const isAvailable = await this.bikeService.checkAvailability(id, startDate, endDate);

      res.json({
        success: true,
        data: {
          bikeId: id,
          startDate,
          endDate,
          available: isAvailable
        }
      });
    } catch (error) {
      console.error('Error checking availability:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'Failed to check availability'
      });
    }
  };
}

export default BikeController;
const locationController = (db) => ({
  createLocation: async (req, res) => {
    try {
      const { board_id, tile_x, tile_y, name, description, faction_id } = req.body;
      const query = `
        INSERT INTO locations (board_id, tile_x, tile_y, name, description, faction_id)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *;
      `;
      const [newLocation] = await db.any(query, [board_id, tile_x, tile_y, name, description, faction_id]);
      res.status(201).json({
        message: 'Location created successfully',
        location: newLocation
      });
    } catch (error) {
      res.status(500).json({ message: 'Error creating location', error: error.message });
    }
  },

  getLocations: async (req, res) => {
    try {
      const locations = await db.any('SELECT * FROM locations');
      res.status(200).json(locations);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching locations', error: error.message });
    }
  },

  getLocation: async (req, res) => {
    try {
      const { id } = req.params;
      const [location] = await db.any('SELECT * FROM locations WHERE id = $1', [id]);
      if (location) {
        res.json(location);
      } else {
        res.status(404).json({ message: 'Location not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error fetching location', error: error.message });
    }
  },

  updateLocation: async (req, res) => {
    try {
      const { id } = req.params;
      const { board_id, tile_x, tile_y, name, description, faction_id } = req.body;
      const query = `
        UPDATE locations
        SET board_id = $1, tile_x = $2, tile_y = $3, name = $4, description = $5, faction_id = $6
        WHERE id = $7
        RETURNING *;
      `;
      const [updatedLocation] = await db.any(query, [board_id, tile_x, tile_y, name, description, faction_id, id]);
      if (updatedLocation) {
        res.json({
          message: `Location ${id} updated successfully`,
          location: updatedLocation
        });
      } else {
        res.status(404).json({ message: 'Location not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error updating location', error: error.message });
    }
  },

  // Only this function edits favorite
  patchFavoriteForLocation: async (req, res) => {
    try {
      const { id } = req.params;
      if (typeof req.body.favorite === "undefined") {
        return res.status(400).json({ message: 'No favorite value provided' });
      }
      const query = `
        UPDATE locations
        SET favorite = $1
        WHERE id = $2
        RETURNING *;
      `;
      const [patchedLocation] = await db.any(query, [req.body.favorite, id]);
      if (patchedLocation) {
        res.json({
          message: `Location ${id} favorite updated successfully`,
          location: patchedLocation
        });
      } else {
        res.status(404).json({ message: 'Location not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error patching location', error: error.message });
    }
  },

  deleteLocation: async (req, res) => {
    try {
      const { id } = req.params;
      await db.any('DELETE FROM locations WHERE id = $1', [id]);
      res.json({
        message: `Location ${id} deleted successfully`
      });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting location', error: error.message });
    }
  }
});

export default locationController;
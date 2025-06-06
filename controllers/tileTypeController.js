const tileTypeController = (db) => ({
  createTileType: async (req, res) => {
    try {
      const { tile_name, color, unit_capacity } = req.body;
      const query = `
        INSERT INTO tile_types (tile_name, color, unit_capacity)
        VALUES ($1, $2, $3)
        RETURNING *;
      `;
      const [newTileType] = await db.any(query, [tile_name, color, unit_capacity]);
      res.status(201).json({
        message: 'Tile type created successfully',
        tileType: newTileType
      });
    } catch (error) {
      res.status(500).json({ message: 'Error creating tile type', error: error.message });
    }
  },

  getTileTypes: async (req, res) => {
    try {
      const tileTypes = await db.any('SELECT * FROM tile_types');
      res.status(200).json(tileTypes);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching tile types', error: error.message });
    }
  },

  updateTileType: async (req, res) => {
    try {
      const { id } = req.params;
      const { tile_name, color, unit_capacity } = req.body;
      const query = `
        UPDATE tile_types
        SET tile_name = $1, color = $2, unit_capacity = $3
        WHERE id = $4
        RETURNING *;
      `;
      const [updatedTileType] = await db.any(query, [tile_name, color, unit_capacity, id]);
      if (updatedTileType) {
        res.json({
          message: `Tile type ${id} updated successfully`,
          tileType: updatedTileType
        });
      } else {
        res.status(404).json({ message: 'Tile type not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error updating tile type', error: error.message });
    }
  },

  deleteTileType: async (req, res) => {
    try {
      const { id } = req.params;
      await db.any('DELETE FROM tile_types WHERE id = $1', [id]);
      res.json({
        message: `Tile type ${id} deleted successfully`
      });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting tile type', error: error.message });
    }
  }
});

export default tileTypeController;
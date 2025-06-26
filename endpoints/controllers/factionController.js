const factionController = (db) => ({
  createFaction: async (req, res) => {
    try {
      const { name, description } = req.body;
      const query = `
        INSERT INTO factions (name, description)
        VALUES ($1, $2)
        RETURNING *;
      `;
      const [newFaction] = await db.any(query, [name, description]);
      res.status(201).json({
        message: 'Faction created successfully',
        faction: newFaction
      });
    } catch (error) {
      res.status(500).json({ message: 'Error creating faction', error: error.message });
    }
  },

  getFactions: async (req, res) => {
    try {
      const factions = await db.any('SELECT * FROM factions');
      res.status(200).json(factions);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching factions', error: error.message });
    }
  },

  getFaction: async (req, res) => {
    try {
      const { id } = req.params;
      const [faction] = await db.any('SELECT * FROM factions WHERE id = $1', [id]);
      if (faction) {
        res.json(faction);
      } else {
        res.status(404).json({ message: 'Faction not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error fetching faction', error: error.message });
    }
  },

  updateFaction: async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description } = req.body;
      const query = `
        UPDATE factions
        SET name = $1, description = $2
        WHERE id = $3
        RETURNING *;
      `;
      const [updatedFaction] = await db.any(query, [name, description, id]);
      if (updatedFaction) {
        res.json({
          message: `Faction ${id} updated successfully`,
          faction: updatedFaction
        });
      } else {
        res.status(404).json({ message: 'Faction not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error updating faction', error: error.message });
    }
  },

  deleteFaction: async (req, res) => {
    try {
      const { id } = req.params;
      await db.any('DELETE FROM factions WHERE id = $1', [id]);
      res.json({
        message: `Faction ${id} deleted successfully`
      });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting faction', error: error.message });
    }
  }
});

export default factionController;
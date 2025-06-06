const boardController = (db) => ({
  createBoard: async (req, res) => {
    try {
      const { game_id, size_x, size_y } = req.body;
      const query = `
        INSERT INTO boards (game_id, size_x, size_y)
        VALUES ($1, $2, $3)
        RETURNING *;
      `;
      const [newBoard] = await db.any(query, [game_id, size_x, size_y]);
      res.status(201).json({
        message: 'Board created successfully',
        board: newBoard
      });
    } catch (error) {
      res.status(500).json({ message: 'Error creating board', error: error.message });
    }
  },

  getBoards: async (req, res) => {
    try {
      const boards = await db.any('SELECT * FROM boards');
      res.status(200).json(boards);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching boards', error: error.message });
    }
  },

  getBoard: async (req, res) => {
    try {
      const { id } = req.params;
      const [board] = await db.any('SELECT * FROM boards WHERE id = $1', [id]);
      if (board) {
        res.json(board);
      } else {
        res.status(404).json({ message: 'Board not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error fetching board', error: error.message });
    }
  },

  updateBoard: async (req, res) => {
    try {
      const { id } = req.params;
      const { game_id, size_x, size_y } = req.body;
      const query = `
        UPDATE boards
        SET game_id = $1, size_x = $2, size_y = $3
        WHERE id = $4
        RETURNING *;
      `;
      const [updatedBoard] = await db.any(query, [game_id, size_x, size_y, id]);
      if (updatedBoard) {
        res.json({
          message: `Board ${id} updated successfully`,
          board: updatedBoard
        });
      } else {
        res.status(404).json({ message: 'Board not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error updating board', error: error.message });
    }
  },

  deleteBoard: async (req, res) => {
    try {
      const { id } = req.params;
      await db.any('DELETE FROM boards WHERE id = $1', [id]);
      res.json({
        message: `Board ${id} deleted successfully`
      });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting board', error: error.message });
    }
  }
});

export default boardController;
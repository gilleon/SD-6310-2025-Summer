const gameController = (db) => ({
  createGame: async (req, res) => {
    try {
      const { title, description } = req.body;
      const query = `
        INSERT INTO games (title, description)
        VALUES ($1, $2)
        RETURNING *;
      `;
      const [newGame] = await db.any(query, [title, description]);
      res.status(201).json({
        message: "Game created successfully",
        game: newGame,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error creating game", error: error.message });
    }
  },

  getGames: async (req, res) => {
    try {
      const games = await db.any("SELECT * FROM games");
      res.status(200).json(games);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error fetching games", error: error.message });
    }
  },

  getGame: async (req, res) => {
    try {
      const { id } = req.params;
      const [game] = await db.any("SELECT * FROM games WHERE id = $1", [id]);
      if (game) {
        res.json(game);
      } else {
        res.status(404).json({ message: "Game not found" });
      }
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error fetching game", error: error.message });
    }
  },

  updateGame: async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description } = req.body;
      const query = `
        UPDATE games
        SET title = $1, description = $2
        WHERE id = $3
        RETURNING *;
      `;
      const [updatedGame] = await db.any(query, [title, description, id]);
      if (updatedGame) {
        res.json({
          message: `Game ${id} updated successfully`,
          game: updatedGame,
        });
      } else {
        res.status(404).json({ message: "Game not found" });
      }
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error updating game", error: error.message });
    }
  },

  deleteGame: async (req, res) => {
    try {
      const { id } = req.params;

      // 1. Find all boards associated with the game
      const boards = await db.any("SELECT id FROM boards WHERE game_id = $1", [
        id,
      ]);
      const boardIds = boards.map((b) => b.id);

      // 2. Delete all tiles for each board
      if (boardIds.length > 0) {
        await db.any("DELETE FROM tiles WHERE board_id IN ($1:csv)", [
          boardIds,
        ]);
        // 3. Delete all boards for the game
        await db.any("DELETE FROM boards WHERE id IN ($1:csv)", [boardIds]);
      }

      // 4. Delete the game itself
      await db.any("DELETE FROM games WHERE id = $1", [id]);

      res.json({
        message: `Game ${id} and all associated boards and tiles deleted successfully`,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error deleting game", error: error.message });
    }
  },
});

export default gameController;

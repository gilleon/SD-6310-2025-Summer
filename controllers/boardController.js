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

      const tileTypes = await db.any("SELECT id FROM tile_types");
      if (tileTypes.length === 0) {
        return res
          .status(400)
          .json({ message: "No tile types available to generate tiles." });
      }

      const tileInserts = [];
      for (let x = 0; x < size_x; x++) {
        for (let y = 0; y < size_y; y++) {
          const randomType =
            tileTypes[Math.floor(Math.random() * tileTypes.length)].id;
          tileInserts.push(
            db.none(
              "INSERT INTO tiles (board_id, tile_type_id, x, y) VALUES ($1, $2, $3, $4)",
              [newBoard.id, randomType, x, y]
            )
          );
        }
      }
      await Promise.all(tileInserts);

      // 4. Fetch all tiles for the new board
      const tiles = await db.any("SELECT * FROM tiles WHERE board_id = $1", [
        newBoard.id,
      ]);

      res.status(201).json({
        message: "Board created successfully",
        board: { ...newBoard, tiles },
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error creating board", error: error.message });
    }
  },

  getBoard: async (req, res) => {
    try {
      const { id } = req.params;
      const [board] = await db.any("SELECT * FROM boards WHERE id = $1", [id]);
      if (!board) {
        return res.status(404).json({ message: "Board not found" });
      }
      const tiles = await db.any("SELECT * FROM tiles WHERE board_id = $1", [
        id,
      ]);
      res.json({ ...board, tiles });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error fetching board", error: error.message });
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
      if (!updatedBoard) {
        return res.status(404).json({ message: "Board not found" });
      }

      // 1. Delete tiles that are now out of bounds
      await db.any(
        "DELETE FROM tiles WHERE board_id = $1 AND (x >= $2 OR y >= $3)",
        [id, size_x, size_y]
      );

      // 2. Generate new tiles for expanded bounds
      const tileTypes = await db.any("SELECT id FROM tile_types");
      if (tileTypes.length === 0) {
        return res
          .status(400)
          .json({ message: "No tile types available to generate tiles." });
      }

      // Find existing tile coordinates
      const existingTiles = await db.any(
        "SELECT x, y FROM tiles WHERE board_id = $1",
        [id]
      );
      const existingCoords = new Set(existingTiles.map((t) => `${t.x},${t.y}`));

      const tileInserts = [];
      for (let x = 0; x < size_x; x++) {
        for (let y = 0; y < size_y; y++) {
          if (!existingCoords.has(`${x},${y}`)) {
            const randomType =
              tileTypes[Math.floor(Math.random() * tileTypes.length)].id;
            tileInserts.push(
              db.none(
                "INSERT INTO tiles (board_id, tile_type_id, x, y) VALUES ($1, $2, $3, $4)",
                [id, randomType, x, y]
              )
            );
          }
        }
      }
      await Promise.all(tileInserts);

      // Fetch all tiles for the updated board
      const tiles = await db.any("SELECT * FROM tiles WHERE board_id = $1", [
        id,
      ]);

      res.json({
        message: `Board ${id} updated successfully`,
        board: { ...updatedBoard, tiles },
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error updating board", error: error.message });
    }
  },
});

export default boardController;

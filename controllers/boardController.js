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

  patchBoard: async (req, res) => {
    try {
      const { id } = req.params;
      const fields = [];
      const values = [];
      let idx = 1;

      if (req.body.game_id !== undefined) {
        fields.push(`game_id = $${idx++}`);
        values.push(req.body.game_id);
      }
      if (req.body.size_x !== undefined) {
        fields.push(`size_x = $${idx++}`);
        values.push(req.body.size_x);
      }
      if (req.body.size_y !== undefined) {
        fields.push(`size_y = $${idx++}`);
        values.push(req.body.size_y);
      }

      if (fields.length === 0) {
        return res.status(400).json({ message: "No fields to update." });
      }

      values.push(id);

      const query = `
      UPDATE boards
      SET ${fields.join(", ")}
      WHERE id = $${idx}
      RETURNING *;
    `;
      const [updatedBoard] = await db.any(query, values);
      if (!updatedBoard) {
        return res.status(404).json({ message: "Board not found" });
      }

      const size_x =
        req.body.size_x !== undefined ? req.body.size_x : updatedBoard.size_x;
      const size_y =
        req.body.size_y !== undefined ? req.body.size_y : updatedBoard.size_y;
      await db.any(
        "DELETE FROM tiles WHERE board_id = $1 AND (x >= $2 OR y >= $3)",
        [id, size_x, size_y]
      );

      const tileTypes = await db.any("SELECT id FROM tile_types");
      if (tileTypes.length === 0) {
        return res
          .status(400)
          .json({ message: "No tile types available to generate tiles." });
      }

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

      const tiles = await db.any("SELECT * FROM tiles WHERE board_id = $1", [
        id,
      ]);

      res.json({
        message: `Board ${id} patched successfully`,
        board: { ...updatedBoard, tiles },
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error patching board", error: error.message });
    }
  },
});

export default boardController;

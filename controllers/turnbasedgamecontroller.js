const gameController = {
  getGame: async (req, res) => {
    res.json({
      game: "Secret",
      id: 0,
      status: "Unknown",
      rules: "Each player must guess the secret word",
    });
  }
}

//TODO: Create New Game

//TODO: Join Game

//TODO: Start Game

//TODO: Get Game State

//TODO: Make a Move

export default gameController;
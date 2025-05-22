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

export default gameController;
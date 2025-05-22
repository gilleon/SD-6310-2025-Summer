const gameAssetController = {
  getGameAssets: async (req, res) => {
    res.json({
      'assets': [
        {
          'title': 'Trees Vol. 1',
          'quantity': 35,
          'gameId': 0
        },
        {
          'title': 'Buildings Vol. 2',
          'quantity': 12,
          'gameId': 0
        }
      ]
    })
  }
}

export default gameAssetController;
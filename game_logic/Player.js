class Player {
  constructor(name, game_id) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.game_id = game_id;
  }
}

export default Player;
class Game {
  constructor(name) {
    this.name = name;
    this.id = crypto.randomUUID();
  }
}

export default Game;
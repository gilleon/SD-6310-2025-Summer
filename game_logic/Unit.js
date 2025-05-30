class Unit {
  constructor(name, player_id, position_x, position_y) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.player_id = player_id;
    this.position_x = position_x;
    this.position_y = position_y;
  }

  moveToPosition(new_x, new_y) {
    this.position_x = new_x;
    this.position_y = new_y;
  }
}

export default Unit;
class Unit {
  constructor(name, player_id, position_x, position_y) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.player_id = player_id;
    this.position_x = position_x;
    this.position_y = position_y;
  }

  moveToPosition(new_x, new_y) {
    if (new_x < 0 || new_y < 0 || new_x > 10 || new_y > 10) {
      return false;
    } else {
      this.position_x = new_x;
      this.position_y = new_y;
      return true;
    }
  }
}

export default Unit;
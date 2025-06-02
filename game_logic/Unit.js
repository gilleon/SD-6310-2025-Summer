class Unit {
  constructor(name, player_id, position_x, position_y) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.player_id = player_id;
    this.position_x = position_x;
    this.position_y = position_y;
  }

  moveToPosition(new_x, new_y, grid_size) {
    if (new_x < 1 || new_y < 1 || new_x > grid_size || new_y > grid_size) {
      return false;
    } else {
      this.position_x = new_x;
      this.position_y = new_y;
      return true;
    }
  }

  attack(target_unit) {
    console.log(`${this.name} attacks ${target_unit.name}`);
  }
}

export default Unit;
import Unit from '../../game_logic/Unit.js'

test('new Unit', () => {
  const unit = new Unit('Warrior', 100, 5, 5);
  expect(unit.name).toBe('Warrior');
  expect(unit.player_id).toBe(100);
  expect(unit.position_x).toBe(5);
  expect(unit.position_y).toBe(5);
  expect(unit.id).toBeDefined();
})

test('Unit position update', () => {
  const unit = new Unit('Archer', 200, 2, 3);
  unit.move(4, 5);
})
import Unit from '../../game_logic/Unit.js'

test('new Unit', () => {
  const unit = new Unit('Warrior', 100, 5, 5);
  expect(unit.name).toBe('Warrior');
  expect(unit.player_id).toBe(100);
  expect(unit.position_x).toBe(5);
  expect(unit.position_y).toBe(5);
  expect(unit.id).toBeDefined();
})

test('Unit moveToPosition', () => {
  const unit = new Unit('Archer', 200, 2, 3);
  expect(unit.position_x).toBe(2);
  expect(unit.position_y).toBe(3);
  const result = unit.moveToPosition(5, 5);
  expect(result).toBe(true);
  expect(unit.position_x).toBe(5);
  expect(unit.position_y).toBe(5);
})

test('Unit moveToPosition - Position Off Board', () => {
  const unit = new Unit('Archer', 200, 2, 3);
  expect(unit.position_x).toBe(2);
  expect(unit.position_y).toBe(3);

  const result = unit.moveToPosition(12, 5);
  expect(result).toBe(false)
  expect(unit.position_x).toBe(2);
  expect(unit.position_y).toBe(3);
})
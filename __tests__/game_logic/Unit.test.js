import Unit from '../../game_logic/Unit.js'

test('new Unit', () => {
  const unit = new Unit('Warrior', 100 /*Player Id Placeholder*/, 5, 5);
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
  const result = unit.moveToPosition(5, 5, 10);
  expect(result).toBe(true);
  expect(unit.position_x).toBe(5);
  expect(unit.position_y).toBe(5);
})

test('Unit moveToPosition - Position Off Board', () => {
  const unit = new Unit('Archer', 200, 2, 3);
  expect(unit.position_x).toBe(2);
  expect(unit.position_y).toBe(3);

  const result = unit.moveToPosition(12, 5, 10);
  expect(result).toBe(false)
  expect(unit.position_x).toBe(2);
  expect(unit.position_y).toBe(3);
})

describe('Unit moveToPosition with different board sizes', () => {
  const testCases = [
    [8, 1, 7, true],
    [8, 0, 8, false],
    [10, 9, 9, true],
    [10, 10, 0, false],
    [5, 4, 4, true],
    [5, 5, 6, false],
  ];

  test.each(testCases)(
    'Grid size (%i), move to (%i, %i) should be %s',
    (gridSize, moveX, moveY, expected) => {
      const unit = new Unit('Test', 1, 0, 0);
      const result = unit.moveToPosition(moveX, moveY, gridSize);
      expect(result).toBe(expected);
    }
  );
});
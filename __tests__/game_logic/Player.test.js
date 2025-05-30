import Player from '../../game_logic/Player.js'

test('new Player', () => {
  const player = new Player('John Doe', 3);
  expect(player.name).toBe('John Doe');
  expect(player.game_id).toBe(3);
  expect(player.id).toBeDefined();
})
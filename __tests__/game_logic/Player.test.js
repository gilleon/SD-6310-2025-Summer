import Player from '../../game_logic/Player.js'

test('new Player', () => {
  const player = new Player('John Doe');
  expect(player.name).toBe('John Doe');
})
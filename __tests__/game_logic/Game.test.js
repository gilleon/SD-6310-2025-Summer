import Game from '../../game_logic/Game.js'

test('new Game', () => {
  const game = new Game('John Doe`s Game');
  expect(game.name).toBe('John Doe`s Game');
  expect(game.id).toBeDefined();
})
import Board from '../../game_logic/Board.js'

test('new Board', () => {
  const board = new Board('John Doe`s Game Board', 3, 10);
  expect(board.name).toBe('John Doe`s Game Board');
  expect(board.game_id).toBe(3);
  expect(board.grid_size).toBe(10);
})
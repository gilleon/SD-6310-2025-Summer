import Board from '../../game_logic/Board.js'

test('new Board', () => {
  const board = new Board('John Doe`s Game Board');
  expect(board.name).toBe('John Doe`s Game Board');
})
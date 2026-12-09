import { gameFromStrings, gameToString } from './utils';

// Add your own boards here to try things out: `npm start`
const samples: Record<string, string[]> = {
  'Horizontal win (X)': ['XXXX', 'OO__', 'O___', '____'],
  'Vertical win (O)': ['XXOX', 'OXOX', 'OXOX', 'XOOO'],
  'Four corners (X)': ['X_OX', '_O__', '__O_', 'X__X'],
  'Interior 2x2 box (O)': ['X_XX', '_OO_', '_OO_', '___X'],
  'In progress': ['XO__', '_X__', '__O_', '____'],
  'Full board, draw': ['XXOO', 'OOXX', 'XXOO', 'OOXX'],
};

for (const [name, rows] of Object.entries(samples)) {
  const game = gameFromStrings(rows);
  console.log(`\n=== ${name} ===`);
  console.log(gameToString(game));
  try {
    console.log('winner:      ', game.checkWinner());
    console.log('game over:   ', game.isGameOver());
    console.log('moves left:  ', game.anyMovesLeft());
  } catch (e) {
    console.log((e as Error).message);
  }
}

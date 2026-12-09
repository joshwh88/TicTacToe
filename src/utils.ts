import { TicTacToe } from './TicTacToe';
import type { Player } from './types';

/**
 * Parse a TicTacToe game from 4 strings of 4 characters.
 * 'X' and 'O' are players; '_' is an empty cell.
 * 
 * Optionally can provide which player moves first.
 *
 *   gameFromStrings(['XXXX', 'OO__', 'O___', '____'])
 */
export function gameFromStrings(rows: string[], firstPlayer: Player = 'X'): TicTacToe {
  const size = TicTacToe.SIZE;
  if (rows.length !== size) {
    throw new Error(`Expected ${size} rows, got ${rows.length}`);
  }

  const xSpaces = new Set<number>();
  const oSpaces = new Set<number>();

  rows.forEach((row, r) => {
    if (row.length !== size) {
      throw new Error(`Row ${r} must have ${size} characters, got ${row.length}: '${row}'`);
    }
    [...row].forEach((cell, c) => {
      const space = r * size + c;
      if (cell === 'X') {
        xSpaces.add(space);
      } else if (cell === 'O') {
        oSpaces.add(space);
      } else if (cell !== '_') {
        throw new Error(`Invalid character '${cell}' at row ${r}, col ${c}. Use 'X', 'O', or '_'.`);
      }
    });
  });

  return new TicTacToe(firstPlayer, xSpaces, oSpaces);
}

/**
 * Inverse of gameFromStrings: renders the board as 4 newline-separated rows
 * of 4 characters ('X', 'O', or '_').
 */
export function gameToString(game: TicTacToe): string {
  const size = TicTacToe.SIZE;
  // `board` is private on TicTacToe; bracket access reads it without modifying that class.
  const { X, O } = game['board'];

  const rows: string[] = [];
  for (let r = 0; r < size; r++) {
    let row = '';
    for (let c = 0; c < size; c++) {
      const space = r * size + c;
      row += X.has(space) ? 'X' : O.has(space) ? 'O' : '_';
    }
    rows.push(row);
  }
  return rows.join('\n');
}

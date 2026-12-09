import type { Board, Player, Distance } from './types';

/**
 * This class represents a 4x4 TicTacToe/Connect 4 game.
 * 
 * The game is won when a player has selected 4 spaces that either:
 *   a) are all 4 corners OR
 *   b) form
 *      1. a horizontal line
 *      2. a vertical line
 *      3. a diagonal line
 *      4. a 2x2 box
 * 
 * To create a TicTacToe game state, call the constructor by providing:
 *   1. player who had first move
 *   2. spaces occupied by X
 *   3. spaces occupied by O
 * 
 * To provide spaces, each space on the board is numbered in numerical order
 * left to right, top to bottom. On the 4x4 board, the spaces range from 0 in
 * the top-left corner to 15 in the bottom-right.
 */
export class TicTacToe {
  
  // Board is fixed at 4 x 4.
  static readonly SIZE = 4;
  static readonly TOTAL_SPACES = TicTacToe.SIZE ** 2;

  /** each win condition (except 4 corners) defined by delta between first numbered space
   * and the 3 subsequent spaces that complete the win condition
   * 
   * ex: hornizontal line in second row
   * first space is space 4 --> (row: 1, col: 0)
   * remaining 3 spaces in horizontal line are 5,6,7 : (1, 1), (1, 2), (1, 3)
   * deltas are (row, col) - (1, 0) --> (0, 1), (0, 2), (0, 3)
  */
  static readonly WIN_CONDITION_SPACE_DELTAS: Record<string, Distance[]> = {
    horizontal:  [[0, 1], [0, 2], [0,3]],
    vertical: [[1, 0], [2, 0], [3, 0]],
    downLeftDiagonal: [[1, -1], [2, -2], [3, -3]],
    downRightDiagonal: [[1, 1], [2, 2], [3, 3]],
    box: [[0, 1], [1, 0], [1, 1]]
  };

  static readonly FOUR_CORNERS = new Set<number>([
    0,
    TicTacToe.SIZE - 1,
    (TicTacToe.SIZE - 1) * TicTacToe.SIZE,
    TicTacToe.SIZE ** 2 - 1
  ]);
  
  private readonly firstPlayer: Player;
  private readonly board: Board;

  /**
   * Construct a 4x4 TicTacToe/Connect 4 game by identifying first player
   * and selected spaces for each player.
   * 
   * For the 4x4 game, spaces are numbered from [0, 15] starting in top left corner
   * going left to right, top to bottom. 
   * 
   * @param firstPlayer Player that had first move in this game
   * @param xSpaces Spaces selected by Player X
   * @param oSpaces Spaces selected by Player O
   */
  constructor(firstPlayer: Player, xSpaces: Set<number>, oSpaces: Set<number>) {
    TicTacToe.confirmValidGame(firstPlayer, xSpaces, oSpaces);
    this.firstPlayer = firstPlayer;
    this.board = {
      X: xSpaces,
      O: oSpaces
    };
  }

  /**
   * Performs the following simple validation checks necessary for a valid game state:
   * 
   * 1. Players must have same number of spaces, or firstPlayer has 1 more
   * 2. All spaces must be >= 0 and < SIZE^2
   * 3. No space can be claimed by both players
   * 
   * Does not include more complicated game theory validation checks:
   * ex: both players can't be winners. a played game ends once first player makes move to win. 
   */
  private static confirmValidGame(firstPlayer: Player, xSpaces: Set<number>, oSpaces: Set<number>) {
    // 1. players have the same number of spaces, or firstPlayer has exactly 1 more
    const firstPlayerCount = (firstPlayer === 'X' ? xSpaces : oSpaces).size;
    const secondPlayerCount = (firstPlayer === 'X' ? oSpaces : xSpaces).size;
    const difference = firstPlayerCount - secondPlayerCount;
    if (difference !== 0 && difference !== 1) {
      throw new Error(
        `Invalid move counts: first player ${firstPlayer} has ${firstPlayerCount} spaces and the other player has ${secondPlayerCount}. ` +
        `Players must have the same number of spaces, or the first player must have 1 more.`
      );
    }

    // 2. all spaces must be integers in [0, TOTAL_SPACES)
    for (const [player, spaces] of [['X', xSpaces], ['O', oSpaces]] as const) {
      TicTacToe.validSpaces(spaces, player);
    }

    // 3. no space can be claimed by both players
    const shared = [...xSpaces].filter((space) => oSpaces.has(space));
    if (shared.length > 0) {
      throw new Error(`Spaces claimed by both players: ${shared.join(', ')}`);
    }
  }

  // Checks all spaces are within the board
  private static validSpaces(spaces: Set<number>, player: Player) {
    for (const space of spaces) {
      if (!Number.isInteger(space) || space < 0 || space >= TicTacToe.TOTAL_SPACES) {
        throw new Error(
          `Invalid space ${space} for player ${player}: spaces must be integers from 0 to ${TicTacToe.TOTAL_SPACES - 1}`
        );
      }
    }
  }

  // Returns the winning player, or null if there is no winner.
  checkWinner(): Player | null {
    // check if each occupied space is the first space in a met win condition
    for (const [player, playerSpaces] of Object.entries(this.board) as [Player, Set<number>][]) {
      // check 4 corners first
      if (TicTacToe.FOUR_CORNERS.difference(playerSpaces).size === 0) {
        return player;
      }

      for (const space of playerSpaces) {
        const row = Math.trunc(space / TicTacToe.SIZE);
        const col = space % TicTacToe.SIZE;
        // evaluate each win condition starting at [row, col]
        for (const deltas of Object.values(TicTacToe.WIN_CONDITION_SPACE_DELTAS)) {
          const possibleWin: Set<number> = new Set<number>();
          for (const [deltaRow, deltaCol] of deltas) {
            // outside bounds of the board. this win condition not possible starting from [row, col]
            if (row + deltaRow >= TicTacToe.SIZE || col + deltaCol >= TicTacToe.SIZE || 
              row + deltaRow < 0 || col + deltaCol < 0) {
              break;
            }
            // calculate space number
            possibleWin.add((row + deltaRow) * TicTacToe.SIZE + col + deltaCol);
          }
          // if size is 3, defined set of spaces is valid possible win condition starting with [row, col].
          // check if player has all of these spaces
          if (possibleWin.size == 3 && possibleWin.difference(playerSpaces).size === 0) {
            return player;
          }
        }
      };
    };
    return null;
  }

  // True if there is a winner or no moves are left.
  isGameOver(): boolean {
    return this.checkWinner() != null || !this.anyMovesLeft();
  }

  // True if at least one empty cell remains
  anyMovesLeft(): boolean {
    return this.board.X.size + this.board.O.size !== TicTacToe.TOTAL_SPACES;
  }
}

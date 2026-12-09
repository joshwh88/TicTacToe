import { describe, it, expect } from 'vitest';
import { gameFromStrings } from '../src/utils';
import { TicTacToe } from '../src/TicTacToe';

describe('checkWinner', () => {
  describe('horizontal line', () => {
    it.each([
      ['top row', ['XXXX', 'OO__', 'O___', '____']],
      ['second row', ['OO__', 'XXXX', 'O___', '____']],
      ['third row', ['OO__', 'O___', 'XXXX', '____']],
      ['bottom row', ['OO__', 'O___', '____', 'XXXX']],
    ])('X wins with %s', (_name, rows) => {
      expect(gameFromStrings(rows).checkWinner()).toBe('X');
    });

    it('O wins with a horizontal line', () => {
      expect(gameFromStrings(['X_X_', 'X___', 'OOOO', '_X__']).checkWinner()).toBe('O');
    });
  });

  describe('vertical line', () => {
    it.each([
      ['first column', ['XO__', 'XO__', 'XO__', 'X___']],
      ['second column', ['OX__', 'OX__', 'OX__', '_X__']],
      ['third column', ['O_X_', 'O_X_', 'O_X_', '__X_']],
      ['last column', ['O__X', 'O__X', 'O__X', '___X']],
    ])('X wins with %s', (_name, rows) => {
      expect(gameFromStrings(rows).checkWinner()).toBe('X');
    });

    it('O wins with a vertical line', () => {
      expect(gameFromStrings(['XO__', 'XO__', 'XO__', '_OX_']).checkWinner()).toBe('O');
    });
  });

  describe('down-right diagonal', () => {
    it('X wins', () => {
      expect(gameFromStrings(['XO__', 'OX_O', '__X_', '___X']).checkWinner()).toBe('X');
    });

    it('O wins', () => {
      expect(gameFromStrings(['OX__', 'XO__', '_XO_', 'X__O']).checkWinner()).toBe('O');
    });
  });

  describe('down-left diagonal', () => {
    it('X wins', () => {
      expect(gameFromStrings(['O__X', 'O_X_', 'OX__', 'X___']).checkWinner()).toBe('X');
    });

    it('O wins', () => {
      expect(gameFromStrings(['X__O', 'X_O_', 'XO__', 'OX__']).checkWinner()).toBe('O');
    });
  });

  describe('2x2 box', () => {
    it.each([
      ['top-left corner', ['XX__', 'XX__', 'OO__', 'O___']],
      ['top-right corner', ['__XX', '__XX', 'OO__', 'O___']],
      ['bottom-left corner', ['OO__', 'O___', 'XX__', 'XX__']],
      ['bottom-right corner', ['OO__', 'O___', '__XX', '__XX']],
      ['top edge', ['OXX_', '_XX_', 'O___', 'O___']],
      ['left edge', ['O___', 'XX__', 'XXO_', '__O_']],
      ['right edge', ['O___', 'O_XX', '__XX', 'O___']],
      ['bottom edge', ['O___', 'O___', '_XX_', 'OXX_']],
      ['interior', ['O___', '_XX_', '_XX_', 'O_O_']],
    ])('X wins with box in %s', (_name, rows) => {
      expect(gameFromStrings(rows).checkWinner()).toBe('X');
    });

    it('O wins with an interior box', () => {
      expect(gameFromStrings(['X_X_', '_OO_', '_OO_', '_X_X']).checkWinner()).toBe('O');
    });
  });

  describe('four corners', () => {
    it('X wins', () => {
      expect(gameFromStrings(['X__X', '_O__', '_OO_', 'X__X']).checkWinner()).toBe('X');
    });

    it('O wins', () => {
      expect(gameFromStrings(['O__O', '_X__', 'XXX_', 'O__O']).checkWinner()).toBe('O');
    });
  });

  describe('no winner', () => {
    it('empty board', () => {
      expect(gameFromStrings(['____', '____', '____', '____']).checkWinner()).toBeNull();
    });

    it('game in progress', () => {
      expect(gameFromStrings(['XO__', '_X__', '__O_', '____']).checkWinner()).toBeNull();
    });

    it('full board draw', () => {
      const game = gameFromStrings(['XXOO', 'OOXX', 'XXOO', 'OOXX']);
      expect(game.checkWinner()).toBeNull();
    });

    it('three in a row is not enough', () => {
      expect(gameFromStrings(['XXX_', 'OO__', 'O___', '____']).checkWinner()).toBeNull();
    });

    it('three in a column is not enough', () => {
      expect(gameFromStrings(['XO__', 'XO__', 'X___', '_O__']).checkWinner()).toBeNull();
    });

    it('three corners is not enough', () => {
      expect(gameFromStrings(['X__X', '_O__', '__O_', 'X___']).checkWinner()).toBeNull();
    });

    it('an L-shape of three is not a box', () => {
      expect(gameFromStrings(['XXO_', 'X___', 'O__X', 'O___']).checkWinner()).toBeNull();
    });

    it('four consecutive space numbers that wrap across rows are not a line', () => {
      // X owns spaces 2, 3, 4, 5
      expect(gameFromStrings(['__XX', 'XX__', 'OO__', 'O___']).checkWinner()).toBeNull();
    });

    it('a column interrupted by the other player is not a line', () => {
      expect(gameFromStrings(['XO__', 'XO__', 'OO__', 'X_X_']).checkWinner()).toBeNull();
    });

    it('top-left corner plus three anti-diagonal spaces is not a line', () => {
      // X owns 0, 3, 6, 9: the anti-diagonal is 3, 6, 9, 12, so this is not a win.
      expect(gameFromStrings(['XO_X', '__XO', '_X__', '_OO_']).checkWinner()).toBeNull();
    });
  });
});

describe('constructor', () => {
  const set = (...spaces: number[]) => new Set<number>(spaces);

  describe('valid games', () => {
    it('accepts an empty board', () => {
      expect(() => new TicTacToe('X', set(), set())).not.toThrow();
      expect(() => new TicTacToe('O', set(), set())).not.toThrow();
    });

    it('accepts equal counts for either first player', () => {
      expect(() => new TicTacToe('X', set(0, 1), set(2, 3))).not.toThrow();
      expect(() => new TicTacToe('O', set(0, 1), set(2, 3))).not.toThrow();
    });

    it('accepts X first with X holding one more space', () => {
      expect(() => new TicTacToe('X', set(0, 1, 2), set(3, 4))).not.toThrow();
    });

    it('accepts O first with O holding one more space', () => {
      expect(() => new TicTacToe('O', set(0, 1), set(2, 3, 4))).not.toThrow();
    });

    it('accepts the lowest and highest space numbers', () => {
      expect(() => new TicTacToe('X', set(0), set(15))).not.toThrow();
    });

    it('accepts a full board', () => {
      expect(() => new TicTacToe('X', set(0, 1, 2, 3, 4, 5, 6, 7), set(8, 9, 10, 11, 12, 13, 14, 15))).not.toThrow();
    });

    it('accepts boards built from strings', () => {
      expect(() => gameFromStrings(['XO__', '_X__', '__O_', '____'])).not.toThrow();
    });
  });

  describe('players must have the same number of spaces, or firstPlayer has 1 more', () => {
    it('throws if X is first and O has more spaces', () => {
      expect(() => new TicTacToe('X', set(0), set(1, 2))).toThrow(/move counts/);
    });

    it('throws if X is first and X has 2 more spaces', () => {
      expect(() => new TicTacToe('X', set(0, 1, 2), set(3))).toThrow(/move counts/);
    });

    it('throws if O is first and X has more spaces', () => {
      expect(() => new TicTacToe('O', set(0), set())).toThrow(/move counts/);
    });

    it('throws if O is first and O has 2 more spaces', () => {
      expect(() => new TicTacToe('O', set(0), set(1, 2, 3))).toThrow(/move counts/);
    });

    it('throws if only one player has moved and it is not the first player', () => {
      expect(() => new TicTacToe('X', set(), set(0))).toThrow(/move counts/);
      expect(() => new TicTacToe('O', set(0), set())).toThrow(/move counts/);
    });
  });

  describe('all spaces must be >= 0 and < 16', () => {
    it.each([
      ['negative', -1],
      ['equal to the total number of spaces', 16],
      ['far above the board', 100],
      ['not an integer', 1.5],
      ['NaN', NaN],
    ])('throws if an X space is %s', (_name, bad) => {
      expect(() => new TicTacToe('X', set(0, bad), set(2, 3))).toThrow(/Invalid space/);
    });

    it.each([
      ['negative', -1],
      ['equal to the total number of spaces', 16],
      ['far above the board', 100],
      ['not an integer', 1.5],
      ['NaN', NaN],
    ])('throws if an O space is %s', (_name, bad) => {
      expect(() => new TicTacToe('X', set(0, 1), set(2, bad))).toThrow(/Invalid space/);
    });
  });

  describe('no space can be claimed by both players', () => {
    it('throws if one space is claimed by both players', () => {
      expect(() => new TicTacToe('X', set(0, 1), set(1, 2))).toThrow(/claimed by both/);
    });

    it('throws if every space is shared', () => {
      expect(() => new TicTacToe('O', set(0, 1, 2), set(0, 1, 2))).toThrow(/claimed by both/);
    });

    it('throws for shared spaces at the edges of the board', () => {
      expect(() => new TicTacToe('X', set(0, 15), set(0, 15))).toThrow(/claimed by both/);
    });
  });
});

# 4x4 Tic Toe

Typescript project for a 4x4 Tic Tac Toe/Connect 4 winner checker.

## Setup
    npm install

## Commands
- `npm start` – runs `src/index.ts` against sample boards (edit the `samples` object to add your own)
- `npm test` – runs the Vitest suite once (`npm run test:watch` for watch mode)
- `npm run typecheck` – type-checks without emitting

## Layout
- `src/TicTacToe.ts` – the class to implement (checkWinner, isGameOver, anyMovesLeft)
- `src/types.ts` – all types defined and used by TicTacToe
- `src/utils.ts` – helpers to build a TicTacToe game from strings ('X', 'O', '_')
- `tests/TicToeClass.test.ts` – tests for each win condition and game state

## Decision Log

1. **Not hardcoding winning combinations:** Since it was given that the board was 4x4, there was a fixed, finite set of combinations of spaces on the board that could win the game. Because of this, I was tempted to simply hardcode this list of 20 combinations and then check if any of these combinations were claimed by a player. I thought this to be the simplest solution, but ultimately decided against this as it felt too extreme to hard code that much logic. Instead, I hard code my version of win condition definitions (`WIN_CONDITION_SPACE_DELTAS`) and use these to programatically generate these winning combinations.

2. **Making class reusable for any game size:** Because I chose to programatically generate winning combinations, `checkWinner()` did not have to rely on knowing the board size was 4x4. For this reason, I chose to hard code 4 as the board size in a private field in the class and then reference this constant throughout any logic that depended on the board size. In this way, the class could be used for a game of any size after a small refactor that makes the private field set in the constructor instead of a constant.

3. **Representing the game as 2 sets of moves made by each player:** I strategically chose this design for 2 reasons: 1) you don't need to store data to represent unoccupied spaces; this is inferred by the space not existing in whatever way the occupied spaces are represented. 2) it makes checking if a winning combination has been obtained by a player (simple set subtraction)

4. **Adding game validations To constructor:** By choosing to have the constructor accept 2 sets of occupied spaces, it makes it easier to provide invalid data as compared to if the constructor accepted a 2D array size 4x4. For this reason, I wanted to protect against the additional possible bad data that I introduced, namely invalid occupied spaces (< 0 or >= 16) and the same space occupied by both players. While I was doing that, I figured I'd add the simple check against a player making too many moves compared to the other player (though this is possible using the 2D array constructor as well).

## My Development with AI Usage

I used Claude for 3 prompts throughout my work on this project.

1. I provided a brief synopsis of the exercise prompt and the stub class (did not copy+paste it verbatim) and then requested:

```
Please generate a mini project setup that includes the stub class and a place for me to run and test it
```
 
This created basically every file in this project at my direction except for the `utils.ts` class which came later. The only file that contained any sort of implementation at this point was `index.ts` which just created a TicTacToe game and printed the results of calling each of the 3 functions (not implemented at this point).

2. I then updated the constructor to accept my choice of arguments and implemented the 3 methods. Then, I updated `index.ts` to print the games instead of just the function return values. Although, I did not implement the functions in `utils.ts`. At this point, I asked Claude to complete these implementations and generate tests for `checkWinner()`:

```
Here I have a typescript project that represents a TicTacToe game. In utils.ts, there are stub definitions for some helper methods for converting games to and from strings. Please fill out these implementations. Additionally, fill out TicTacToe.test.ts to include test cases for checkWinner. Be sure to include test cases for games won via all of the defined win conditions as well as games that are complete or incomplete and do not have a winner. Please limit your edits to only what I have requested in this message.
```

The response to this noted that virtually all checkWinner tests were failing:

```
I filled in utils.ts and TicTacToe.test.ts and touched nothing else. Against your current TicTacToe.ts, 26 of the tests fail, because the class has bugs that make checkWinner always return null. Against a patched scratch copy of the class, all 36 pass (the constructor it.todo stays pending), so the failures come from the class, not the boards.

[continues in much more detail about the exact edits]
```

At this point, I debugged `checkWinner()` and realized my `return player` statement existed within 2 `forEach` loops so the return was just exiting the loop and not resulting in the function actually returning the winning player. Converting the `forEach` to for loops (lines 123 and 129) immediately led to all tests passing.

3. Finally, I asked Claude to complete `confirmValidGame()` function that I had left unimplemented and to generate tests to see if the constructor would properly throw/not throw an exception if the game was invalid/valid:

```
The TicTacToe class contains an unimplemented static function for confirmValidGame. I've left a comment detailing the specific validation checks I want covered in this function. Please implement these validations and update the constructor test block to test the constructor against various valid inputs and invalid inputs for each of the defined validation checks.
```

Barring minor code cleaup/refactor on the this function, this left the project code in its final state.
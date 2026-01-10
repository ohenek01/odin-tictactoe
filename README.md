# odin-tictactoe

# Tic Tac Toe Project

## Description

This project is a browser-based Tic Tac Toe game built with vanilla JavaScript as part of The Odin Project curriculum.  
The main goal of this project is to practice JavaScript concepts such as factory functions, the module pattern, closures, and separation of logic from the DOM.

The game allows two players to enter their names using browser prompts and take turns placing X and O on a 3x3 grid.  
The game detects wins, draws, and prevents invalid moves.

---

## Features

- Two-player Tic Tac Toe game
- Player names entered using browser prompts
- Turn-based gameplay
- Win detection for all possible combinations
- Draw detection
- Prevents overwriting occupied cells
- Clean separation of game logic and DOM rendering

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Factory Functions
- Module Pattern
- DOM Manipulation

---

## Project Structure

- `GameBoard` module handles the game state
- `Player` factory creates player objects
- `GameController` module manages game flow and rules
- DOM logic renders the board and updates the UI

---

## How It Works

1. When the page loads, players are prompted to enter their names.
2. Player 1 uses the X marker and Player 2 uses the O marker.
3. Players take turns clicking cells on the board.
4. The game checks for a win or draw after every move.
5. Once the game ends, no further moves are allowed.

---

## How to Run the Project

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2.	Navigate to the project folder:
   ```bash
    cd odin-tictactoe
  ```
3.	Open index.html in your browser.
  No additional setup or dependencies are required.

---

### Live Preview

https://ohenek01.github.io/odin-tictactoe/

---

### Learning Outcomes
1. Understanding factory functions and modules
2. Managing state without global variables
3. Separating logic from presentation
4. Writing cleaner and more maintainable JavaScript
5. Debugging using the browser console

---

### Acknowledgements

This project is part of The Odin Project JavaScript curriculum.
It follows the recommended project structure and best practices taught in the course.

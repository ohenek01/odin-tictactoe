const player1Name = prompt("Enter Player 1 name(X):") || Player1;
const player2Name = prompt("Enter player 2 name(O):") || Player2;

const GameBoard = (() => {
    const board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setCell = (index, marker) => {
        if(board[index] === ""){
            board[index] = marker;
            return true;
        }
        return false;
    }

    const reset = () => {
        board.fill("");
    }

    return { getBoard, setCell, reset };
})();

const Player = (name, marker) => {
    return { name, marker }
}

const GameController = (() => {
    const players = [
        Player(player1Name, "X"),
        Player(player2Name, "O")
    ]; 

    let currentPlayer = players[0];
    let gameOver = false;

    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    const playRound = (index) => {
        if(gameOver) return;

        if(GameBoard.setCell(index, currentPlayer.marker)){
            if(checkWin()){
                gameOver = true;
                DisplayController.showResult(`${currentPlayer.name} wins!`);
                return;
            }
            if(checkDraw()){
                gameOver = true;
                DisplayController.showResult(`It's a draw!`);
                return;
            }

            switchPlayer();
        };
    };

    const switchPlayer = () => {
        currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
        DisplayController.updateTurn(currentPlayer.name);
    };

    const checkWin = () => {
        return winPatterns.some(combo => 
            combo.every(index => 
                GameBoard.getBoard()[index] === currentPlayer.marker
            )
        );
    };

    const checkDraw = () => {
        return GameBoard.getBoard().every(cell => cell !== "");
    };

    const restart = () => {
        GameBoard.reset();
        currentPlayer = players[0];
        gameOver = false;
        DisplayController.render();
        DisplayController.updateTurn(currentPlayer.name);
        DisplayController.clearResult();
    }

    return { playRound, restart }
})();

const DisplayController = (() => {
    const cells = document.querySelectorAll(".cells");
    const turnText = document.querySelector(".turn");
    const resultText = document.querySelector(".result");
    const restartBtn = document.querySelector(".restartbtn");

    const render = () => {
        cells.forEach((cell, index) => {
            cell.textContent = GameBoard.getBoard()[index];
        })
    }

    const updateTurn = (playerName) => {
        turnText.textContent = `${playerName}'s turn!`;
    }

    const showResult = (message) => {
        resultText.textContent = message;
    }

    const clearResult = () => {
        resultText.textContent = "";
    }

    cells.forEach((cell, index) => {
        cell.addEventListener("click", () => {
            GameController.playRound(index);
            render();
        })
    })

    restartBtn.addEventListener("click", () => {
        GameController.restart();
    })

    return { render, updateTurn, clearResult, showResult }
})();


const GameBoard = (() => {
    const board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setCell = (index, marker) => {
        if(board[index] === ""){
            board[index] = marker;
            return true
        }
        return false;
    }

    const reset = () => {
        board.fill("");
    }

    return { getBoard, setCell, reset };
})

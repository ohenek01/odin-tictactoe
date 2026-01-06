function gameController(playerOneName = 'Player One', playerTwoName = 'Player Two'){
    const players = [
        {
            name: playerOneName;
            token: 0;
        },
        {
            name: playerTwoName;
            token: 1;
        }
    ]

    let activePlayer = players[0];

    function switchTurns(){
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    function getActivePlayer(){
        return activePlayer;
    }
}
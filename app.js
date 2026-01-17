const GameBoard = (function createGameboard(){
    let gameboard = ['','','','','','','','','']

    return {gameboard}
})()

const containerDiv = document.querySelector('.container')
const turnDisplay = document.querySelector('.turn-display')
const gameOverDisplay = document.querySelector('.game-over-display')
const startButton = document.querySelector('.start')

const display = (function handleDisplay(){
    let renderBoard = function(){
        turnDisplay.textContent = ''
        containerDiv.textContent = ''
        gameOverDisplay.textContent=''
        turnDisplay.textContent = `${game.playerTurn.name}(${game.playerTurn.marker}) turn`
        GameBoard.gameboard.forEach((item,i)=>{
            const button = document.createElement('button')
            button.setAttribute('data-id',i)
            button.textContent = item
            button.addEventListener('click',()=>{                
                if (button.textContent !== '' || game.isGameOver){
                    return
                }
                game.playRound(i)
            })
            containerDiv.append(button)
        })

        if (game.isGameOver){
            turnDisplay.textContent=''
            if (game.winner !== ''){
                return gameOverDisplay.textContent = `GameOver ${game.winner.name}(${game.winner.marker}) won`
            }
            return gameOverDisplay.textContent = `GameOver its a tie`
        }
        
    }

    return {renderBoard}
})()

function getRandomCell(){
    let radomCell = Math.floor(Math.random()*9)
    if (GameBoard.gameboard[radomCell] !== ''){
        radomCell = getRandomCell()
    }
    return radomCell
}

function createPlayer(marker,name){
    const play = (cell) =>{
        if(GameBoard.gameboard[cell] !== 'X' || GameBoard.gameboard[cell] !== 'O'){
            GameBoard.gameboard[cell] = marker
        }

    }
    
    return {marker,name,play}
}

const game = (function createGame(){

    const player1Name = prompt('enter player1 name:')
    const player2Name = prompt('enter player2 name:')

    const player1 = createPlayer('O',player1Name)
    const player2 = createPlayer('X',player2Name)

    let playerTurn = player1
    let winner = ''
    let isGameOver = false

    const start = function(){
        GameBoard.gameboard = ['','','','','','','','','']
        winner = ''
        isGameOver = ''
        playerTurn = player1
    }

    const playRound = function(cell){
        if ( playerTurn === player1){
            playerTurn = player2
            player1.play(cell)
            if(checkWinner(player1.marker)){
                winner=player1
            }
        }else{
            playerTurn = player1
            player2.play(cell)
            if(checkWinner(player2.marker)){
                winner=player2
            }
        }
        if(GameBoard.gameboard.every(value=>value!=='')){
            isGameOver = true
        }
        display.renderBoard()
        console.log(GameBoard.gameboard,winner,isGameOver);
    }

    const checkWinner = (marker) =>{
        let winningSequences =[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

         for (let winningSequence of winningSequences){            
            let winner = winningSequence.every(value=>{
               return GameBoard.gameboard[value]===marker
            })
            
            if (winner) {
                console.log(`player ${marker} is the winner `);
                isGameOver = true
                return true
            }
        }
        return false
    }
    return {playRound,get playerTurn(){return playerTurn},checkWinner, get winner(){return winner}, get isGameOver(){return isGameOver},start}
})()

startButton.addEventListener('click',()=>{
    startButton.textContent = 'restart'
    game.start()
    display.renderBoard()
})

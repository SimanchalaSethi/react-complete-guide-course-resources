import { useState } from "react";
import GameBoard from "./components/GameBoard";
import Player from "./components/Player";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./winning-combinations";
import GameOver from "./components/GameOver";
function deriveActivePlayer(gameTurns){
 let currentPlayer = 'X';
      if(gameTurns.length > 0 && gameTurns[0].player === 'X'){
        currentPlayer='O';
      }
      return currentPlayer;
}

function App() {
  const [players, setPlayers] = useState({
    X: 'Player 1',
    O: 'Player 2',
  });
  const [gameTurns, setGameTurns] = useState([]);
  // const [activePlayer, setActivePlayer] =useState('X');
  // const [hasWinner, setHasWinner] = useState(false);
  const activePlayer = deriveActivePlayer (gameTurns);
  
  let winner = null;
  for(const combination of WINNING_COMBINATIONS){
    const firstSquare = combination[0];
    const firstSquareInTurns = gameTurns.find(turn => turn.square.row === firstSquare.row && turn.square.col === firstSquare.col);
    if(!firstSquareInTurns) continue;
    const firstPlayer = firstSquareInTurns.player;
    let hasWinningCombination = true;
    for(const square of combination){
      const squareInTurns = gameTurns.find(turn => turn.square.row === square.row && turn.square.col === square.col);
      if(!squareInTurns || squareInTurns.player !== firstPlayer){
        hasWinningCombination = false;
        break;
      }
    }
    if(hasWinningCombination){
      // setHasWinner(true);
      console.log(`Player ${firstPlayer} has won the game!`);
      winner = firstPlayer;
    }
  }
  const hasDraw = !winner && gameTurns.length === 9;
  function handleSelectSquare(rowIndex, colIndex){
    console.log(rowIndex, colIndex)
    // setActivePlayer((curActivePlayer)=> curActivePlayer === 'X'?'O':'X');
    setGameTurns(prevTurns =>{
      const currentPlayer = deriveActivePlayer (prevTurns);
      const updatedTurns = [{square:{
        row:rowIndex, col: colIndex
      },player:currentPlayer},...prevTurns];
      return updatedTurns;
    })
  }
  function resetGame(){
    setGameTurns([]);
  }
  function handlePlayerNameChange(symbol, newName){
    setPlayers((prevPlayers)=>({
      ...prevPlayers,
      [symbol]: newName,
    }));
  }
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName="player 1" symbol="X" isActive={activePlayer ==='X'} onChangeName={handlePlayerNameChange}/>
          <Player initialName="player 2" symbol="O" isActive={activePlayer ==='O'}  onChangeName={handlePlayerNameChange}/>
        </ol>
       {(winner || hasDraw) && <GameOver winner={winner=='X'? players.X: players.O} onRestart={resetGame}/>}
        <GameBoard onSelectSquare={handleSelectSquare} turns = {gameTurns}/>
      </div>
      <Log turns={gameTurns}/>
    </main>
  );
}

export default App;

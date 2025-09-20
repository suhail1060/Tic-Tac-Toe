import {useState} from 'react';
import Player from './components/Player';
import GameBoard from './components/GameBoard';
import Logs from './components/Logs';
import {WINNING_COMBINATIONS} from './winning-combinations.js';
import GameOver from './components/GameOver.jsx';

const INITIAL_GAME_BOARD=[
    [null, null, null],
    [null, null, null],
    [null, null, null]
];

const PLAYERS={
  'X':'Player 1',
  'O':'Player 2'
};

function deriveGameBoard(gameTurns){
  let gameBoard=[...INITIAL_GAME_BOARD.map(innerArray=>[...innerArray])];

for(const turn of gameTurns){
    const {square,player}=turn;
    const {row, col}=square;

    gameBoard[row][col]=player;
}
return gameBoard;
}

function derivedActivePlayer(turn){
  let currentPlayer='X';
      if(turn.length>0 && turn[0].player==='X'){
        currentPlayer='O';
      }
      return currentPlayer;
}

function deriveWinner(gameBoard, players){
  let winner;

for(const combination of WINNING_COMBINATIONS){
  const firstSquareSymbol=gameBoard[combination[0].row][combination[0].column]
  const secondSquareSymbol=gameBoard[combination[1].row][combination[1].column]
  const thridSquareSymbol=gameBoard[combination[2].row][combination[2].column]

  if(firstSquareSymbol && firstSquareSymbol===secondSquareSymbol && firstSquareSymbol===thridSquareSymbol){
    winner=players[firstSquareSymbol];
  }
  
}
return winner;
}

function App() {
  // const [activePlayer, setActivePlayer]=useState('X');
  const [gameTurns, setGameTurns]=useState([]);
  const activePlayer=derivedActivePlayer(gameTurns);
  const [players,setPlayers]=useState(PLAYERS)

  

  const gameBoard=deriveGameBoard(gameTurns);
  const winner=deriveWinner(gameBoard, players);
  const hasDraw=gameTurns.length===9 && !winner;

  function handleSelectSquare(rowIndex, colIndex){
    // setActivePlayer((curActivePlayer)=>curActivePlayer==='X'?'O':'X');
    setGameTurns((prevTurns)=>{
      // let currentPlayer='X';
      // if(prevTurns.length>0 && prevTurns[0].player==='X'){
      //   currentPlayer='O';
      // }
      const currentPlayer=derivedActivePlayer(prevTurns);
      const updatedTurns=[{square:{row:rowIndex, col:colIndex},player:currentPlayer},...prevTurns]

      return updatedTurns;
    });

    
  }

  function handlePlayersChange(symbol, newName){
    setPlayers(prevPlayers=>{
      return {
        ...prevPlayers,
        [symbol]:newName
      };
    });
  }

  function handleRestart(){
    setGameTurns([]);
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName={PLAYERS.X} symbol="X" isActive={activePlayer==='X'} onChangeName={handlePlayersChange}/>
          <Player initialName={PLAYERS.O} symbol="O" isActive={activePlayer==='O'} onChangeName={handlePlayersChange}/>
        </ol>
       
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestart}/>}
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}/>
      </div>
      <Logs turns={gameTurns}/>
    </main>
  )
}

export default App

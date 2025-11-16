import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
// export default function GameBoard({onSelectSquare, activeSymbol}) {
  export default function GameBoard({onSelectSquare, turns}) {
// console.log(activeSymbol)
//   const [gameBoard, setGameBoard] = useState(initialGameBoard);
//   function handleSelectSquare(rowIndex, colIndex) {
//     setGameBoard((prevGameBoard) => {
//       const updateBoard = [
//         ...prevGameBoard.map((innerArray) => [...innerArray]),
//       ];
//       updateBoard[rowIndex][colIndex] = activeSymbol;
//       return updateBoard;
//     });
//     onSelectSquare();
//   }
  // return (
  //   <ol id="game-board">
  //     {gameBoard.map((row, rowIndex) => (
  //       <li key={rowIndex}>
  //         <ol>
  //           {row.map((playerSymbol, colIndex) => (
  //             <li key={colIndex}>
  //               <button onClick={() => handleSelectSquare(rowIndex, colIndex)}>
  //                 {playerSymbol}
  //               </button>
  //             </li>
  //           ))}
  //         </ol>
  //       </li>
  //     ))}
  //   </ol>
  // );
    let gameBoard = initialGameBoard;
    for(const turn of turns){
      const {square, player} = turn;
      const {row, col} = square;
      gameBoard[row][col] =player;
    }
    return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={()=>onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol !== null}>
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

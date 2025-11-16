export default function GameOver({winner, OnRestart}) {
  return (
    <div id="game-over">
      <h2>Game Over</h2>
    {winner && <p>Player {winner} has won the game!</p>}
    {!winner && <p>It's a draw!</p>}
      <p>Thanks for playing!</p>
      <p>
        <button onClick={OnRestart}>Rematch!</button>
      </p>
    </div>
  );
}
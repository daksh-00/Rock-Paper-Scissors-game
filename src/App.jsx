import { useState } from 'react'

export default function App(){
  const [userMove,setUserMove]=useState("Paper");
  const [computerMove,setComputerMove]=useState("Rock");
  const [result,setResult]=useState("");
  const [rounds,setRounds]=useState(0);

  let emojisData={"Rock":"🪨","Paper":"📄","Scissor":"✂️"}

  function handleClick(move){
    setUserMove(move)

    let compMove=generateComputerMove()
    setComputerMove(compMove)

    let gameResult=getResult(move,compMove)
    setResult(gameResult)

    setRounds(rounds+1)
  }

  function generateComputerMove(){
    let value=Math.random()
    if(value<0.33){
      return "Rock"
    }else if(value<0.67){
      return "Paper"
    }else{
      return "Scissor"
    }
  }

  function getResult(user,comp){
    if(user===comp){
      return "Draw"
    }else if(
      (user==="Rock" && comp==="Scissor") ||
      (user==="Paper" && comp==="Rock") ||
      (user==="Scissor" && comp==="Paper")
    ){
      return "You Win 🎉"
    }else{
      return "Computer Wins 💻"
    }
  }

  function handleReset(){
    setUserMove("Paper")
    setComputerMove("Rock")
    setResult("")
    setRounds(0)
  }

  return(
    <div>
      <h1>Computer : You</h1>

      <h1>{emojisData[computerMove]} : {emojisData[userMove]}</h1>

      <h2>{result}</h2>
      <h3>Rounds Played: {rounds}</h3>

      <button onClick={()=>handleClick("Rock")}>🪨</button>
      <button onClick={()=>handleClick("Paper")}>📄</button>
      <button onClick={()=>handleClick("Scissor")}>✂️</button>

      <br /><br />
      <button onClick={handleReset}>Reset Game</button>
    </div>
  )
}
import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



let word = 'TRAIN'

const getSquare = () => ({
  is_in_word: false,
  submited_letter: "",
  staged_letter: "",
  is_solved: false
})


const grid = []
const rows = 6
const columns = 5

for (let i = 0; i < rows; i++) {
    let row = []
    for (let j = 0; j < columns; j++) {
      row.push(getSquare())
    }
    grid.push(row)
}

grid[0][0].submited_letter = 'C'
grid[0][1].submited_letter = 'R'
grid[0][2].submited_letter = 'A'
grid[0][2].is_in_word = true
grid[0][3].submited_letter = 'N'
grid[0][4].submited_letter = 'E'
grid[0][4].is_solved = true


const App = () => {
  const [count, setCount] = useState(0)
  const [typedWord, setTypedWord] = useState(0)

  useEffect(()=> {
   
    console.log("hello")
  }, [])

  // returns the correctly formatted cell based on the cells status
  const getFormattedCell = (square) => {
    if (square.is_solved) { // green letter
      return <div className="grid-item" style={{backgroundColor:'#6aaa64'}}><p>{square.submited_letter}</p></div>
    }
    else if (square.is_in_word) { // orange letter
      return <div className="grid-item" style={{backgroundColor:'#c9b458'}}><p>{square.submited_letter}</p></div>
    }
    else if (square.submited_letter) { // user submited a word
      return <div className="grid-item" style={{backgroundColor:'#787c7e'}}><p>{square.submited_letter}</p></div> 
    }
    else if (square.staged_letter) { // user has typed in this cell
      return <div className="grid-item" style={{border:'#787c7e'}}><p>{square.submited_letter}</p></div> 
    }

    else {
      return <div className="grid-item" style={{border: "2px solid#d3d6da"}}><p>{square.submited_letter}</p></div> 
    }
  }



  const showGrid = (
    <div className="grid">
      {grid.map(row => (
        <div className="grid-row">
          {row.map(item => (
            getFormattedCell(item)
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <>
      {showGrid}
      <button onClick={() => setTypedWord(typedWord)}>
          Submit
        </button>
    </>
  );


  const example = (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}
export default App


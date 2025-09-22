import Counter  from './counter'
import './App.css'


function App() {
  function handleClick()
  {
    alert("clicked")
  }

const handleClick2 = () => {
  alert("clicked 2")
}
const handleAdd5 =(num)=>{
  const newNUm =num+5;
  alert (newNUm)
}

  return (
    <>
      
      <h1>Vite + React</h1>

      <Counter>   </Counter>

{/*      
<button onClick="handleClick()">click me</button> */}

<button onClick={handleClick}>click me</button>
<button onClick={handleClick2}>click me</button>
<button onClick={() => handleAdd5(10)}>click me</button>







    </>
  )
}

export default App

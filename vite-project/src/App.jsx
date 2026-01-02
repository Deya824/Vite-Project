import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  //Conditional Rendering
  const[showbtn,setshowbtn]=useState(true);
  const[showbtn1,setshowbtn1]=useState(false);
  const [todos, setTodos] = useState([

  {
    name: "Hi",
    desc:"This is todo one"
  },
  {
    name:"Deya Here",
    desc:"I am the one"
  },
  {
    name:"We",
    desc:"gonna rock"
  }

  ]);
  //list rendering
//   const Todo=({todo})=>{
// return( <> 
//   <div className='todo' >{todo.name}</div>
//    <div className='todo'>{todo.desc}</div>
//    </>
// )

  

// }
  
  

  return (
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
      
       
      {showbtn?<button>Showbtn is true</button>: <button>Showbtn is false</button>}
      {showbtn1&& <button>Showbtn1 is here babe</button>}
      <div className="card">
        <button onClick={() => {
          setshowbtn(!showbtn);
        }}>
          Toggle
        </button>
        <button onClick={()=>{
          setCount(count+1)
          setshowbtn1(!showbtn1);
        }}> Count is {count}</button>
        <h2>To do List</h2>
        {/*List rendering. We use todos.map instead of <Todo/> because here useSate todos is there as a list*/}
        {/*here we are rendaring list through map function*/}


        {todos.map(todo => {
          //return <Todo todo={todo} key={todo.name} />
          //2nd way without creating another component
          return(
            <div key={todo.name}  className='m-4 border border-amber-50'>
              <div className="todo">{todo.name}</div>
              <div className="todo">{todo.desc}</div>

            </div>          )

        })
        }
       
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

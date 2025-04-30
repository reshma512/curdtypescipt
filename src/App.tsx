import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MainScreen } from './screen/MainScreen'
import { HomeScreen } from './screen/HomeScreen.tsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'


const apiUrl = import.meta.env;
console.log("qqqqqq", apiUrl)
const router=createBrowserRouter([
  {
path:'/',
element:<MainScreen/>,
},
{
  path:'/homenew12',
  element:<HomeScreen/>,
  }
])

function App() {
  const [count, setCount] = useState(0)

  return (

    <div>
      <RouterProvider router={router} />
     
      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>




  )
}

export default App

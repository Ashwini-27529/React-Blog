import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login, { Profile, Setting, Userkey } from './assets/UserComponent.jsx'
import ToDo from './ToDo.jsx'

function App() {
  const [count, setCount] = useState(0)
  const name="Ash"

  let x = 10;
  let y = 20;
 let path = "http://t3.gstatic.com/images?q=tbn:ANd9GcRVEtyr_tvp0lshVy6FR5X5p_cJQ5KSM1UL9y0m7LSz5Vq9NK3VK95BwVxlcF7S3neUBwuQY64N"
  function fruit(){
    return"apple"
  }
  function sum(a,b){
    return a+b
  }
  return (
    <>
      <h1>Welcome to My Blog</h1>
      <p>This is a simple blog built with React.</p>
      <Login/>
      <Profile/>
      <Setting/>
      <ToDo/>
      <h1>{Userkey}</h1>
<h1>{name}</h1>
<h1>{x+y}</h1>
<h1>{fruit()}</h1>
<h1>{sum(10,100)}</h1>
<img src={path} alt="" />
    </>
  )
}

export default App

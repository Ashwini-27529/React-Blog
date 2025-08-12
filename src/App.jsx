import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login, { Profile, Setting, Userkey } from './assets/UserComponent.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Welcome to My Blog</h1>
      <p>This is a simple blog built with React.</p>
      <Login/>
      <Profile/>
      <Setting/>
      <h1>{Userkey}</h1>

    </>
  )
}

export default App

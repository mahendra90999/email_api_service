import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Toaster } from 'react-hot-toast';
import EmailSender from './Components/EmailSender'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      

      <Toaster position="top-center"/>
      <EmailSender />
    </>
  )
}

export default App

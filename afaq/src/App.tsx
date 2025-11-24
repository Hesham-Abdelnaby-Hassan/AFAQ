import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AfaqOnePage from './HomePage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <AfaqOnePage />
  )
}

export default App

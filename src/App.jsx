import React, { useState, useEffect } from 'react'
import { format } from 'date-fns'
import './App.css'  // styling

function App() {
  const [currentTime, setCurrentTime] = useState(new Date())

  // update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer) // cleanup on unmount
  }, [])

  return (
    <div className="app-container">
      <h1 className="title">Current Time</h1>
      <div className="time-display">
        {format(currentTime, 'HH:mm:ss')}
      </div>
    </div>
  )
}

export default App


     

export default App

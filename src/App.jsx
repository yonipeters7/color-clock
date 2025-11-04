import React, { useState, useEffect } from 'react'
import { format } from 'date-fns'
import './App.css'

function App() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [bgColor, setBgColor] = useState('#6a11cb') // initial background color

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      setCurrentTime(now)

      // generate a color based on time (hh:mm:ss)
      const seconds = now.getSeconds()
      const minutes = now.getMinutes()
      const hours = now.getHours()

      // simple formula to create a color from time
      const r = Math.floor((hours / 23) * 255)
      const g = Math.floor((minutes / 59) * 255)
      const b = Math.floor((seconds / 59) * 255)

      setBgColor(`rgb(${r}, ${g}, ${b})`)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="app-container" style={{ backgroundColor: bgColor }}>
      <h1 className="title">Current Time</h1>
      <div className="time-display">
        {format(currentTime, 'HH:mm:ss')}
      </div>
    </div>
  )
}

export default App

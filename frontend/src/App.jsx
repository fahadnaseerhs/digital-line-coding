import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Header          from './components/layout/Header'
import LineCodingPanel from './components/linecoding/LineCodingPanel'
import PCMPanel        from './components/pcm/PCMPanel'
import ErrorBoundary   from './components/ErrorBoundary'

export default function App() {
  const [task, setTask]           = useState('linecoding')
  const [direction, setDirection] = useState(1)

  const handleSwitch = (next) => {
    if (next === task) return
    setDirection(next === 'pcm' ? 1 : -1)
    setTask(next)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#0A0A0F' }}>
      <Header activeTask={task} onSwitch={handleSwitch} />

      <main style={{ flex: 1, overflowY: 'auto' }}>
        <ErrorBoundary key={task}>
          {task === 'linecoding' ? <LineCodingPanel /> : <PCMPanel />}
        </ErrorBoundary>
      </main>
    </div>
  )
}

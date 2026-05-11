import { useEffect, useState, useRef } from 'react'

export default function BinaryDisplay({ binaryString }) {
  const [displayed, setDisplayed] = useState('')
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!binaryString) { setDisplayed(''); return }

    setDisplayed('')
    let i = 0
    intervalRef.current = setInterval(() => {
      i++
      setDisplayed(binaryString.slice(0, i))
      if (i >= binaryString.length) clearInterval(intervalRef.current)
    }, 16)

    return () => clearInterval(intervalRef.current)
  }, [binaryString])

  if (!binaryString) return null

  return (
    <div style={{
      padding: '18px 20px',
      borderRadius: 14,
      background: '#111118',
      border: '1px solid rgba(255,255,255,0.07)',
    }}>
      <div style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: '#505060',
        fontFamily: 'Space Grotesk, sans-serif',
        marginBottom: 10,
      }}>
        Binary Output
      </div>
      <div style={{
        fontSize: 14,
        lineHeight: 1.7,
        color: '#00D4AA',
        fontFamily: 'JetBrains Mono, monospace',
        wordBreak: 'break-all',
      }}>
        {displayed}
        {displayed.length < binaryString.length && (
          <span style={{
            display: 'inline-block',
            width: 2,
            height: '1em',
            background: '#00D4AA',
            marginLeft: 2,
            verticalAlign: 'text-bottom',
            animation: 'blink 1s step-end infinite',
          }} />
        )}
      </div>
    </div>
  )
}

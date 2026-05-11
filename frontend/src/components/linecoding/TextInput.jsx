import { motion } from 'framer-motion'
import { useState } from 'react'

export default function TextInput({ value, onChange, onEncode, loading }) {
  const [focused, setFocused] = useState(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <label style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: '#505060',
        fontFamily: 'Space Grotesk, sans-serif',
      }}>
        Input
      </label>

      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && onEncode()}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        maxLength={100}
        placeholder="Enter name or reg number…"
        style={{
          width: '100%',
          padding: '14px 18px',
          borderRadius: 12,
          fontSize: 16,
          fontFamily: 'DM Sans, sans-serif',
          background: '#1A1A24',
          border: `1.5px solid ${focused ? 'rgba(0,212,170,0.5)' : 'rgba(255,255,255,0.08)'}`,
          color: '#FFFFFF',
          outline: 'none',
          caretColor: '#00D4AA',
          transition: 'border-color 0.2s',
          boxSizing: 'border-box',
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <span style={{ fontSize: 12, color: '#505060', fontFamily: 'DM Sans, sans-serif' }}>
          {value.length} / 100
        </span>
      </div>

      <motion.button
        onClick={onEncode}
        disabled={loading || !value.trim()}
        whileHover={!loading && value.trim() ? { scale: 1.02 } : {}}
        whileTap={!loading && value.trim() ? { scale: 0.98 } : {}}
        style={{
          width: '100%',
          padding: '15px 0',
          borderRadius: 12,
          fontSize: 15,
          fontWeight: 600,
          fontFamily: 'Space Grotesk, sans-serif',
          letterSpacing: '0.03em',
          background: loading || !value.trim() ? '#1A1A24' : '#00D4AA',
          color: loading || !value.trim() ? '#505060' : '#0A0A0F',
          border: loading || !value.trim() ? '1.5px solid rgba(255,255,255,0.06)' : 'none',
          cursor: loading || !value.trim() ? 'not-allowed' : 'pointer',
          transition: 'background 0.2s, color 0.2s',
        }}
      >
        {loading ? 'Generating…' : 'Generate Waveform'}
      </motion.button>
    </div>
  )
}

import { motion } from 'framer-motion'

export default function Header({ activeTask, onSwitch }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        padding: '20px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Name + subtitle */}
      <div>
        <div style={{ fontFamily: 'Space Grotesk, sans-serif', display: 'flex', alignItems: 'baseline', gap: 0 }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.5px' }}>Fahad</span>
          <span style={{ fontSize: 28, fontWeight: 700, color: '#00D4AA', letterSpacing: '-0.5px', marginLeft: 8 }}>Naseer</span>
        </div>
        <div style={{
          fontSize: 11,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#505060',
          fontFamily: 'DM Sans, sans-serif',
          marginTop: 3,
        }}>
          Digital Signal Encoder
        </div>
      </div>

      {/* Task switcher */}
      <div style={{
        display: 'flex',
        background: '#111118',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 12,
        padding: 4,
        gap: 4,
      }}>
        {[
          { key: 'linecoding', label: 'Line Coding' },
          { key: 'pcm',        label: 'PCM Modulation' },
        ].map(({ key, label }) => {
          const active = activeTask === key
          return (
            <motion.button
              key={key}
              onClick={() => onSwitch(key)}
              whileTap={{ scale: 0.97 }}
              style={{
                position: 'relative',
                padding: '10px 22px',
                borderRadius: 9,
                fontSize: 14,
                fontWeight: 600,
                fontFamily: 'Space Grotesk, sans-serif',
                color: active ? '#0A0A0F' : '#A0A0B0',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                zIndex: 1,
              }}
            >
              {active && (
                <motion.div
                  layoutId="task-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 9,
                    background: '#00D4AA',
                    zIndex: -1,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {label}
            </motion.button>
          )
        })}
      </div>
    </motion.header>
  )
}

import { motion } from 'framer-motion'
import { SCHEMES } from '../../constants/schemes'

export default function SchemeSelector({ selected, onSelect }) {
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
        Scheme
      </label>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
      }}>
        {SCHEMES.map(scheme => {
          const active = selected === scheme.key
          return (
            <motion.button
              key={scheme.key}
              onClick={() => onSelect(scheme.key)}
              whileTap={{ scale: 0.96 }}
              title={scheme.description}
              style={{
                padding: '12px 10px',
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: 'Space Grotesk, sans-serif',
                textAlign: 'center',
                background: active ? 'rgba(0,212,170,0.12)' : '#1A1A24',
                border: active
                  ? '1.5px solid rgba(0,212,170,0.45)'
                  : '1.5px solid rgba(255,255,255,0.07)',
                color: active ? '#00D4AA' : '#A0A0B0',
                cursor: 'pointer',
                transition: 'all 0.18s ease',
              }}
            >
              {scheme.label}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

import { motion, AnimatePresence } from 'framer-motion'

export default function NyquistWarning({ show, signalFreq, samplingFreq }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -12, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -12, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
            padding: '14px 18px',
            borderRadius: 14,
            marginBottom: 16,
            background: 'rgba(245,158,11,0.08)',
            border: '1.5px solid rgba(245,158,11,0.35)',
          }}>
            <svg width="20" height="20" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M9 2L16.5 15H1.5L9 2Z" stroke="#F59E0B" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M9 7v3.5M9 13h.01" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#F59E0B', fontFamily: 'Space Grotesk, sans-serif' }}>
                Nyquist Theorem Violated — Aliasing Will Occur
              </div>
              <div style={{ fontSize: 12, color: '#A0A0B0', fontFamily: 'DM Sans, sans-serif', marginTop: 4 }}>
                Sampling frequency ({samplingFreq} Hz) must be ≥ 2 × signal frequency ({signalFreq} Hz = {2 * signalFreq} Hz minimum).
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

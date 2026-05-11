import AnimatedNumber from '../shared/AnimatedNumber'

function Card({ label, value, unit, mono = false, accent = false }) {
  return (
    <div style={{
      flex: 1,
      padding: '16px 18px',
      borderRadius: 14,
      background: '#1A1A24',
      border: accent ? '1.5px solid rgba(245,158,11,0.35)' : '1px solid rgba(255,255,255,0.07)',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
    }}>
      <span style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: '#505060',
        fontFamily: 'Space Grotesk, sans-serif',
      }}>
        {label}
      </span>
      <span style={{
        fontSize: 20,
        fontWeight: 700,
        color: accent ? '#F59E0B' : '#FFFFFF',
        fontFamily: mono ? 'JetBrains Mono, monospace' : 'Space Grotesk, sans-serif',
        display: 'flex',
        alignItems: 'baseline',
        gap: 4,
      }}>
        {value}
        {unit && <span style={{ fontSize: 12, fontWeight: 400, color: '#A0A0B0' }}>{unit}</span>}
      </span>
    </div>
  )
}

export default function PCMMetrics({ result }) {
  if (!result) return null
  const { bits_per_sample, bit_rate, nyquist_satisfied } = result

  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Card label="Bits / Sample" value={<AnimatedNumber value={bits_per_sample} format={v => Math.round(v)} />} unit="bits" mono />
      <Card label="Bit Rate"      value={<AnimatedNumber value={bit_rate} format={v => v.toFixed(0)} />} unit="bps" />
      <Card label="Nyquist"       value={nyquist_satisfied ? 'Satisfied ✓' : 'Violated ✗'} accent={!nyquist_satisfied} />
    </div>
  )
}

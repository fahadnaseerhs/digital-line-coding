import AnimatedNumber from '../shared/AnimatedNumber'

function Card({ label, value, unit, mono = false }) {
  return (
    <div style={{
      flex: 1,
      padding: '18px 20px',
      borderRadius: 14,
      background: '#1A1A24',
      border: '1px solid rgba(255,255,255,0.07)',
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
        fontSize: 22,
        fontWeight: 700,
        color: '#FFFFFF',
        fontFamily: mono ? 'JetBrains Mono, monospace' : 'Space Grotesk, sans-serif',
        display: 'flex',
        alignItems: 'baseline',
        gap: 4,
      }}>
        {value}
        {unit && (
          <span style={{ fontSize: 13, fontWeight: 400, color: '#A0A0B0' }}>
            {unit}
          </span>
        )}
      </span>
    </div>
  )
}

export default function MetricCards({ parameters }) {
  if (!parameters) return null

  const voltageLabel = parameters.voltage_levels
    .map(v => (v === 0 ? '0' : v > 0 ? `+${v}V` : `${v}V`))
    .join(', ')

  return (
    <div style={{ display: 'flex', gap: 14 }}>
      <Card
        label="Bit Duration"
        value={<AnimatedNumber value={parameters.bit_duration} format={v => v.toFixed(1)} />}
        unit="ms"
      />
      <Card
        label="Bandwidth"
        value={parameters.bandwidth_label}
        mono
      />
      <Card
        label="Voltage Levels"
        value={voltageLabel}
        mono
      />
    </div>
  )
}

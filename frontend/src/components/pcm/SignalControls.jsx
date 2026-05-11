import { motion } from 'framer-motion'

function SliderRow({ label, param, value, min, max, step, unit, onChange }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, color: '#A0A0B0', fontFamily: 'DM Sans, sans-serif' }}>
          {label}
        </span>
        <span style={{
          fontSize: 12,
          padding: '3px 10px',
          borderRadius: 8,
          background: '#111118',
          color: '#00D4AA',
          fontFamily: 'JetBrains Mono, monospace',
          border: '1px solid rgba(0,212,170,0.2)',
        }}>
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={e => onChange(param, parseFloat(e.target.value))}
        style={{
          width: '100%',
          height: 6,
          borderRadius: 3,
          appearance: 'none',
          background: `linear-gradient(to right, #00D4AA ${pct}%, #111118 ${pct}%)`,
          outline: 'none',
          cursor: 'pointer',
        }}
      />
    </div>
  )
}

function SelectRow({ label, param, value, options, onChange }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, color: '#A0A0B0', fontFamily: 'DM Sans, sans-serif' }}>
          {label}
        </span>
        <span style={{
          fontSize: 12,
          padding: '3px 10px',
          borderRadius: 8,
          background: '#111118',
          color: '#00D4AA',
          fontFamily: 'JetBrains Mono, monospace',
          border: '1px solid rgba(0,212,170,0.2)',
        }}>
          {value} levels
        </span>
      </div>
      <select
        value={value}
        onChange={e => onChange(param, parseInt(e.target.value))}
        style={{
          width: '100%',
          padding: '10px 14px',
          borderRadius: 10,
          fontSize: 13,
          background: '#111118',
          border: '1.5px solid rgba(255,255,255,0.08)',
          color: '#FFFFFF',
          fontFamily: 'DM Sans, sans-serif',
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        {options.map(o => (
          <option key={o} value={o}>{o} levels ({Math.log2(o)} bits/sample)</option>
        ))}
      </select>
    </div>
  )
}

export default function SignalControls({ params, onUpdate, onEncode, loading }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <label style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: '#505060',
        fontFamily: 'Space Grotesk, sans-serif',
      }}>
        Signal Parameters
      </label>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        padding: '20px',
        borderRadius: 14,
        background: '#1A1A24',
        border: '1px solid rgba(255,255,255,0.07)',
      }}>
        <SliderRow label="Signal Frequency"   param="signal_frequency"   value={params.signal_frequency}   min={1}   max={20}  step={1}   unit="Hz" onChange={onUpdate} />
        <SliderRow label="Signal Amplitude"   param="signal_amplitude"   value={params.signal_amplitude}   min={0.5} max={5}   step={0.5} unit="V"  onChange={onUpdate} />
        <SliderRow label="Sampling Frequency" param="sampling_frequency" value={params.sampling_frequency} min={5}   max={200} step={5}   unit="Hz" onChange={onUpdate} />
        <SliderRow label="Duration"           param="duration"           value={params.duration}           min={0.5} max={5}   step={0.5} unit="s"  onChange={onUpdate} />
        <SelectRow label="Quantization Levels" param="quantization_levels" value={params.quantization_levels}
          options={[2, 4, 8, 16, 32, 64, 128, 256]} onChange={onUpdate} />
      </div>

      <motion.button
        onClick={onEncode}
        disabled={loading}
        whileHover={!loading ? { scale: 1.02 } : {}}
        whileTap={!loading ? { scale: 0.98 } : {}}
        style={{
          width: '100%',
          padding: '15px 0',
          borderRadius: 12,
          fontSize: 15,
          fontWeight: 600,
          fontFamily: 'Space Grotesk, sans-serif',
          background: loading ? '#1A1A24' : '#00D4AA',
          color: loading ? '#505060' : '#0A0A0F',
          border: loading ? '1.5px solid rgba(255,255,255,0.06)' : 'none',
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'background 0.2s',
        }}
      >
        {loading ? 'Processing…' : 'Run PCM Encoding'}
      </motion.button>
    </div>
  )
}

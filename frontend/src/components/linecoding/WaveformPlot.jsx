import { useEffect, useRef } from 'react'
import Plotly from 'plotly.js-dist-min'
import { PLOTLY_CONFIG, DARK_LAYOUT, TEAL } from '../../constants/plotConfig'
import { SCHEME_MAP } from '../../constants/schemes'
import LoadingSpinner from '../shared/LoadingSpinner'

function buildBitShapes(numBits, bitDuration) {
  const shapes = []
  for (let i = 1; i < numBits; i++) {
    shapes.push({
      type: 'line',
      x0: i * bitDuration, x1: i * bitDuration,
      y0: 0, y1: 1, yref: 'paper',
      line: { color: 'rgba(255,255,255,0.08)', width: 1, dash: 'dot' },
    })
  }
  return shapes
}

function buildBitAnnotations(bits, bitDuration) {
  if (bits.length > 32) return []
  return bits.map((bit, i) => ({
    x: (i + 0.5) * bitDuration,
    y: 1.06, yref: 'paper',
    text: String(bit),
    showarrow: false,
    font: { family: 'JetBrains Mono, monospace', size: 10, color: '#505060' },
  }))
}

function buildAmplitudeShapes(levels) {
  return levels.map(v => ({
    type: 'line',
    x0: 0, x1: 1, xref: 'paper',
    y0: v, y1: v,
    line: { color: 'rgba(255,255,255,0.1)', width: 1, dash: 'dash' },
  }))
}

export default function WaveformPlot({ result, scheme, loading }) {
  const divRef = useRef(null)

  useEffect(() => {
    if (!divRef.current) return

    if (!result) {
      Plotly.purge(divRef.current)
      return
    }

    const time           = result.time           || []
    const voltage        = result.voltage        || []
    const binary_string  = result.binary_string  || ''
    const parameters     = result.parameters     || {}
    const voltage_levels = parameters.voltage_levels || [0, 1]
    const bit_duration   = parameters.bit_duration   || 1

    const bits      = binary_string.replace(/ /g, '').split('').map(Number)
    const numBits   = bits.length
    const schemeInfo = SCHEME_MAP[scheme] || {}
    const isBipolar  = schemeInfo.bipolar ?? false
    const yRange     = isBipolar ? [-1.4, 1.4] : [-0.35, 1.4]

    const data = [{
      x: time,
      y: voltage,
      type: 'scatter',
      mode: 'lines',
      line: { color: TEAL, width: 2.5, shape: 'hv' },
      hovertemplate: 'T = %{x:.3f}<br>V = %{y:.2f} V<extra></extra>',
    }]

    const layout = {
      ...DARK_LAYOUT,
      height: 320,
      paper_bgcolor: '#111118',
      plot_bgcolor:  '#111118',
      title: {
        text: `Waveform — ${schemeInfo.label ?? scheme}`,
        font: { family: 'Space Grotesk, sans-serif', size: 14, color: '#FFFFFF' },
        x: 0.02, xanchor: 'left',
      },
      xaxis: {
        ...DARK_LAYOUT.xaxis,
        title: { text: 'Time (bit periods)', font: { size: 11, color: '#505060' } },
        range: [0, numBits * bit_duration],
      },
      yaxis: {
        ...DARK_LAYOUT.yaxis,
        title: { text: 'Amplitude (V)', font: { size: 11, color: '#505060' } },
        range: yRange,
        tickvals: voltage_levels,
        ticktext: voltage_levels.map(v => v === 0 ? '0' : v > 0 ? `+${v}` : `${v}`),
      },
      shapes: [
        ...buildBitShapes(numBits, bit_duration),
        ...buildAmplitudeShapes(voltage_levels),
      ],
      annotations: [
        ...buildBitAnnotations(bits, bit_duration),
        {
          x: 1, y: 1.06, xref: 'paper', yref: 'paper',
          text: `${numBits} bits`,
          showarrow: false,
          font: { family: 'JetBrains Mono, monospace', size: 11, color: '#505060' },
          xanchor: 'right',
        },
      ],
      margin: { t: 48, r: 28, b: 48, l: 60 },
    }

    Plotly.react(divRef.current, data, layout, PLOTLY_CONFIG)

    // Draw animation
    setTimeout(() => {
      const paths = divRef.current?.querySelectorAll('.js-line') || []
      paths.forEach(path => {
        try {
          const len = path.getTotalLength ? path.getTotalLength() : 10000
          path.style.strokeDasharray  = len
          path.style.strokeDashoffset = len
          path.style.transition = 'none'
          void path.getBoundingClientRect()
          path.style.transition = 'stroke-dashoffset 0.85s cubic-bezier(0.4,0,0.2,1)'
          path.style.strokeDashoffset = 0
        } catch (_) {}
      })
    }, 100)

    return () => {
      if (divRef.current) Plotly.purge(divRef.current)
    }
  }, [result, scheme])

  if (loading) return <LoadingSpinner height={320} />

  if (!result) return (
    <div style={{
      height: 320,
      background: '#111118',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 12, color: '#505060' }}>〜</div>
        <div style={{ color: '#505060', fontSize: 14, fontFamily: 'DM Sans, sans-serif' }}>
          Enter text and click Generate Waveform
        </div>
      </div>
    </div>
  )

  return (
    <div
      ref={divRef}
      style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', width: '100%' }}
    />
  )
}

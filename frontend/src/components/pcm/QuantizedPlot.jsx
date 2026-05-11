import { useEffect, useRef } from 'react'
import Plotly from 'plotly.js-dist-min'
import { PLOTLY_CONFIG, DARK_LAYOUT, TEAL } from '../../constants/plotConfig'

export default function QuantizedPlot({ timeAnalog, signalAnalog, timeSamples, quantizedValues, amplitude, quantizationLevels, duration }) {
  const divRef = useRef(null)

  useEffect(() => {
    if (!divRef.current || !timeSamples) return

    const analogTrace = {
      x: timeAnalog, y: signalAnalog,
      type: 'scatter', mode: 'lines',
      line: { color: 'rgba(255,255,255,0.12)', width: 1, shape: 'spline' },
      hoverinfo: 'skip', showlegend: false,
    }

    const quantizedTrace = {
      x: timeSamples, y: quantizedValues,
      type: 'scatter', mode: 'lines',
      line: { color: TEAL, width: 2, shape: 'hv' },
      hovertemplate: 't = %{x:.4f} s<br>Q = %{y:.3f} V<extra></extra>',
      showlegend: false,
    }

    // Quantization level grid lines
    const stepSize = (2 * amplitude) / quantizationLevels
    const levelShapes = Array.from({ length: quantizationLevels }, (_, i) => {
      const v = -amplitude + stepSize * (i + 0.5)
      return {
        type: 'line', x0: 0, x1: 1, xref: 'paper', y0: v, y1: v,
        line: { color: 'rgba(245,158,11,0.18)', width: 1, dash: 'dot' },
      }
    })

    const layout = {
      ...DARK_LAYOUT,
      height: 200,
      paper_bgcolor: '#111118',
      plot_bgcolor:  '#111118',
      title: {
        text: '③ Quantized Signal',
        font: { family: 'Space Grotesk, sans-serif', size: 12, color: '#FFFFFF' },
        x: 0.02, xanchor: 'left',
      },
      xaxis: { ...DARK_LAYOUT.xaxis, title: { text: 'Time (s)', font: { size: 10, color: '#505060' } }, range: [0, duration] },
      yaxis: { ...DARK_LAYOUT.yaxis, title: { text: 'Amplitude (V)', font: { size: 10, color: '#505060' } }, range: [-(amplitude + 0.2), amplitude + 0.2] },
      shapes: levelShapes,
    }

    Plotly.react(divRef.current, [analogTrace, quantizedTrace], layout, PLOTLY_CONFIG)
    return () => { if (divRef.current) Plotly.purge(divRef.current) }
  }, [timeSamples, quantizedValues, amplitude, quantizationLevels, duration])

  return <div ref={divRef} style={{ width: '100%' }} />
}

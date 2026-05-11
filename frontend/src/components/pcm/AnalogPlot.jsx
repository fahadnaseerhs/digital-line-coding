import { useEffect, useRef } from 'react'
import Plotly from 'plotly.js-dist-min'
import { PLOTLY_CONFIG, DARK_LAYOUT, TEAL } from '../../constants/plotConfig'

export default function AnalogPlot({ timeAnalog, signalAnalog, amplitude, duration }) {
  const divRef = useRef(null)

  useEffect(() => {
    if (!divRef.current || !timeAnalog) return

    const data = [{
      x: timeAnalog,
      y: signalAnalog,
      type: 'scatter',
      mode: 'lines',
      line: { color: TEAL, width: 2, shape: 'spline' },
      hovertemplate: 't = %{x:.4f} s<br>V = %{y:.3f} V<extra></extra>',
    }]

    const layout = {
      ...DARK_LAYOUT,
      height: 200,
      paper_bgcolor: '#111118',
      plot_bgcolor:  '#111118',
      title: {
        text: '① Original Analog Signal',
        font: { family: 'Space Grotesk, sans-serif', size: 12, color: '#FFFFFF' },
        x: 0.02, xanchor: 'left',
      },
      xaxis: { ...DARK_LAYOUT.xaxis, title: { text: 'Time (s)', font: { size: 10, color: '#505060' } }, range: [0, duration] },
      yaxis: { ...DARK_LAYOUT.yaxis, title: { text: 'Amplitude (V)', font: { size: 10, color: '#505060' } }, range: [-(amplitude + 0.2), amplitude + 0.2] },
    }

    Plotly.react(divRef.current, data, layout, PLOTLY_CONFIG)
    return () => { if (divRef.current) Plotly.purge(divRef.current) }
  }, [timeAnalog, signalAnalog, amplitude, duration])

  return <div ref={divRef} style={{ width: '100%' }} />
}

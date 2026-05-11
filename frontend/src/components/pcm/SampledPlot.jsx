import { useEffect, useRef } from 'react'
import Plotly from 'plotly.js-dist-min'
import { PLOTLY_CONFIG, DARK_LAYOUT, TEAL, AMBER } from '../../constants/plotConfig'

export default function SampledPlot({ timeAnalog, signalAnalog, timeSamples, sampleValues, amplitude, duration, nyquistViolated }) {
  const divRef = useRef(null)
  const stemColor = nyquistViolated ? AMBER : TEAL

  useEffect(() => {
    if (!divRef.current || !timeSamples) return

    // Faint analog reference
    const analogTrace = {
      x: timeAnalog, y: signalAnalog,
      type: 'scatter', mode: 'lines',
      line: { color: 'rgba(255,255,255,0.12)', width: 1, shape: 'spline' },
      hoverinfo: 'skip', showlegend: false,
    }

    // Stems: build as one trace using None gaps
    const stemX = [], stemY = []
    timeSamples.forEach((t, i) => {
      stemX.push(t, t, null)
      stemY.push(0, sampleValues[i], null)
    })
    const stemTrace = {
      x: stemX, y: stemY,
      type: 'scatter', mode: 'lines',
      line: { color: stemColor, width: 1.5 },
      hoverinfo: 'skip', showlegend: false,
    }

    // Dots at top of stems
    const dotTrace = {
      x: timeSamples, y: sampleValues,
      type: 'scatter', mode: 'markers',
      marker: { color: stemColor, size: 7 },
      hovertemplate: 't = %{x:.4f} s<br>V = %{y:.3f} V<extra></extra>',
      showlegend: false,
    }

    const layout = {
      ...DARK_LAYOUT,
      height: 200,
      paper_bgcolor: '#111118',
      plot_bgcolor:  '#111118',
      title: {
        text: '② Sampled Signal',
        font: { family: 'Space Grotesk, sans-serif', size: 12, color: nyquistViolated ? AMBER : '#FFFFFF' },
        x: 0.02, xanchor: 'left',
      },
      xaxis: { ...DARK_LAYOUT.xaxis, title: { text: 'Time (s)', font: { size: 10, color: '#505060' } }, range: [0, duration] },
      yaxis: { ...DARK_LAYOUT.yaxis, title: { text: 'Amplitude (V)', font: { size: 10, color: '#505060' } }, range: [-(amplitude + 0.2), amplitude + 0.2] },
    }

    Plotly.react(divRef.current, [analogTrace, stemTrace, dotTrace], layout, PLOTLY_CONFIG)
    return () => { if (divRef.current) Plotly.purge(divRef.current) }
  }, [timeSamples, sampleValues, nyquistViolated, amplitude, duration])

  return <div ref={divRef} style={{ width: '100%' }} />
}

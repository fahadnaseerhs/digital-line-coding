import { useEffect, useRef } from 'react'
import Plotly from 'plotly.js-dist-min'
import { PLOTLY_CONFIG, DARK_LAYOUT, AMBER } from '../../constants/plotConfig'

export default function PCMOutputPlot({ pcmBinary, bitsPerSample, timeSamples, duration }) {
  const divRef = useRef(null)

  useEffect(() => {
    if (!divRef.current || !pcmBinary) return

    const bits = pcmBinary.replace(/ /g, '').split('').map(Number)
    const numBits = bits.length
    const bitDur = duration / numBits

    // NRZ waveform using None gaps for clean steps
    const timeArr = [], voltArr = []
    bits.forEach((bit, i) => {
      timeArr.push(i * bitDur, (i + 1) * bitDur - 1e-9)
      voltArr.push(bit, bit)
    })

    const data = [{
      x: timeArr, y: voltArr,
      type: 'scatter', mode: 'lines',
      line: { color: AMBER, width: 2, shape: 'hv' },
      hovertemplate: 'bit = %{y}<extra></extra>',
      showlegend: false,
    }]

    // Sample group separators
    const groupShapes = (timeSamples || []).map(t => ({
      type: 'line', x0: t, x1: t, y0: 0, y1: 1, yref: 'paper',
      line: { color: 'rgba(245,158,11,0.2)', width: 1, dash: 'dot' },
    }))

    // Binary code labels per sample
    const codes = pcmBinary.split(' ')
    const annotations = (timeSamples || []).map((t, i) => ({
      x: t + (duration / timeSamples.length) / 2,
      y: 1.1, yref: 'paper',
      text: codes[i] ?? '',
      showarrow: false,
      font: { family: 'JetBrains Mono, monospace', size: 9, color: '#505060' },
    }))

    const layout = {
      ...DARK_LAYOUT,
      height: 200,
      paper_bgcolor: '#111118',
      plot_bgcolor:  '#111118',
      title: {
        text: '④ PCM Binary Output',
        font: { family: 'Space Grotesk, sans-serif', size: 12, color: '#FFFFFF' },
        x: 0.02, xanchor: 'left',
      },
      xaxis: { ...DARK_LAYOUT.xaxis, title: { text: 'Time (s)', font: { size: 10, color: '#505060' } }, range: [0, duration] },
      yaxis: { ...DARK_LAYOUT.yaxis, title: { text: 'Bit', font: { size: 10, color: '#505060' } }, range: [-0.3, 1.4], tickvals: [0, 1] },
      shapes: groupShapes,
      annotations,
    }

    Plotly.react(divRef.current, data, layout, PLOTLY_CONFIG)
    return () => { if (divRef.current) Plotly.purge(divRef.current) }
  }, [pcmBinary, timeSamples, duration])

  return <div ref={divRef} style={{ width: '100%' }} />
}

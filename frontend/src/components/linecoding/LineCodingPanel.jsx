import { useEffect, useState } from 'react'
import TextInput      from './TextInput'
import SchemeSelector from './SchemeSelector'
import WaveformPlot   from './WaveformPlot'
import BinaryDisplay  from './BinaryDisplay'
import MetricCards    from './MetricCards'
import ErrorBanner    from '../shared/ErrorBanner'
import { useLineCoding } from '../../hooks/useLineCoding'

export default function LineCodingPanel() {
  const { text, setText, scheme, selectScheme, result, loading, error, encode } = useLineCoding()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30)
    return () => clearTimeout(t)
  }, [])

  // Re-encode when scheme changes if we already have a result
  useEffect(() => {
    if (result) encode()
  }, [scheme]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(16px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      display: 'grid',
      gridTemplateColumns: '360px 1fr',
      gap: 28,
      padding: '32px 40px',
      maxWidth: 1400,
      margin: '0 auto',
      boxSizing: 'border-box',
    }}>

      {/* ── Left column ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <TextInput value={text} onChange={setText} onEncode={encode} loading={loading} />
        <SchemeSelector selected={scheme} onSelect={selectScheme} />
        <ErrorBanner message={error} />
      </div>

      {/* ── Right column ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <WaveformPlot result={result} scheme={scheme} loading={loading} />
        <MetricCards parameters={result?.parameters} />
        <BinaryDisplay binaryString={result?.binary_string} />
      </div>

    </div>
  )
}

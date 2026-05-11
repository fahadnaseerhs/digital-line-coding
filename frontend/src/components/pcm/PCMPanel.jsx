import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SignalControls  from './SignalControls'
import NyquistWarning  from './NyquistWarning'
import AnalogPlot      from './AnalogPlot'
import SampledPlot     from './SampledPlot'
import QuantizedPlot   from './QuantizedPlot'
import PCMOutputPlot   from './PCMOutputPlot'
import PCMMetrics      from './PCMMetrics'
import ErrorBanner     from '../shared/ErrorBanner'
import LoadingSpinner  from '../shared/LoadingSpinner'
import { usePCM }      from '../../hooks/usePCM'

const DELAYS = [0, 0.15, 0.30, 0.45]

function PlotCard({ children, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      style={{
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {children}
    </motion.div>
  )
}

export default function PCMPanel() {
  const { params, updateParam, result, loading, error, encode } = usePCM()
  const [visible, setVisible] = useState(false)
  const nyquistViolated = result ? !result.nyquist_satisfied : false

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(16px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      display: 'grid',
      gridTemplateColumns: '320px 1fr',
      gap: 28,
      padding: '32px 40px',
      maxWidth: 1400,
      margin: '0 auto',
      boxSizing: 'border-box',
    }}>

      {/* ── Left: controls ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <SignalControls params={params} onUpdate={updateParam} onEncode={encode} loading={loading} />
        <ErrorBanner message={error} />
        <PCMMetrics result={result} />
      </div>

      {/* ── Right: plots ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <NyquistWarning
          show={nyquistViolated}
          signalFreq={params.signal_frequency}
          samplingFreq={params.sampling_frequency}
        />

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[0,1,2,3].map(i => <LoadingSpinner key={i} height={200} />)}
          </div>
        )}

        {!loading && result && (
          <>
            <PlotCard delay={DELAYS[0]}>
              <AnalogPlot
                timeAnalog={result.time_analog}
                signalAnalog={result.signal_analog}
                amplitude={params.signal_amplitude}
                duration={params.duration}
              />
            </PlotCard>
            <PlotCard delay={DELAYS[1]}>
              <SampledPlot
                timeAnalog={result.time_analog}
                signalAnalog={result.signal_analog}
                timeSamples={result.time_samples}
                sampleValues={result.sample_values}
                amplitude={params.signal_amplitude}
                duration={params.duration}
                nyquistViolated={nyquistViolated}
              />
            </PlotCard>
            <PlotCard delay={DELAYS[2]}>
              <QuantizedPlot
                timeAnalog={result.time_analog}
                signalAnalog={result.signal_analog}
                timeSamples={result.time_samples}
                quantizedValues={result.quantized_values}
                amplitude={params.signal_amplitude}
                quantizationLevels={params.quantization_levels}
                duration={params.duration}
              />
            </PlotCard>
            <PlotCard delay={DELAYS[3]}>
              <PCMOutputPlot
                pcmBinary={result.pcm_binary}
                bitsPerSample={result.bits_per_sample}
                timeSamples={result.time_samples}
                duration={params.duration}
              />
            </PlotCard>
          </>
        )}

        {!loading && !result && (
          <div style={{
            height: 220,
            background: '#111118',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>∿</div>
              <div style={{ color: '#505060', fontSize: 14, fontFamily: 'DM Sans, sans-serif' }}>
                Configure parameters and click Run PCM Encoding
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  )
}

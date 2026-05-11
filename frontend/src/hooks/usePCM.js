import { useState, useCallback } from 'react'
import { encodePCM } from '../api/pcm'

const DEFAULTS = {
  signal_frequency:    5,
  signal_amplitude:    1.0,
  sampling_frequency:  40,
  quantization_levels: 8,
  duration:            1.0,
}

export function usePCM() {
  const [params,  setParams]  = useState(DEFAULTS)
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const updateParam = useCallback((key, value) => {
    setParams(prev => ({ ...prev, [key]: value }))
  }, [])

  const encode = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await encodePCM(params)
      setResult(data)
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || 'Request failed'
      setError(msg)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }, [params])

  return { params, updateParam, result, loading, error, encode }
}

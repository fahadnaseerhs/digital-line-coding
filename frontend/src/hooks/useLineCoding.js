import { useState, useCallback } from 'react'
import { encodeText } from '../api/linecoding'

export function useLineCoding() {
  const [text,     setText]     = useState('Fahad Naseer')
  const [scheme,   setScheme]   = useState('manchester')
  const [result,   setResult]   = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)

  const encode = useCallback(async () => {
    if (!text.trim()) return
    setLoading(true)
    setError(null)
    try {
      const data = await encodeText(text.trim(), scheme)
      setResult(data)
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || 'Request failed'
      setError(msg)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }, [text, scheme])

  // Re-encode automatically when scheme changes (if we already have a result)
  const selectScheme = useCallback((key) => {
    setScheme(key)
  }, [])

  return { text, setText, scheme, selectScheme, result, loading, error, encode }
}

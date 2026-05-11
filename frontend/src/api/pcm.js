import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || ''

/**
 * POST /api/pcm
 * @param {object} params — { signal_frequency, signal_amplitude, sampling_frequency, quantization_levels, duration }
 * @returns {Promise<PCMResponse>}
 */
export async function encodePCM(params) {
  const { data } = await axios.post(`${BASE}/api/pcm`, params)
  return data
}

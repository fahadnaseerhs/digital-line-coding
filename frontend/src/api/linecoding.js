import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || ''

/**
 * POST /api/encode
 * @param {string} text   — user input
 * @param {string} scheme — one of the 6 scheme keys
 * @returns {Promise<EncodeResponse>}
 */
export async function encodeText(text, scheme) {
  const { data } = await axios.post(`${BASE}/api/encode`, { text, scheme })
  return data
}

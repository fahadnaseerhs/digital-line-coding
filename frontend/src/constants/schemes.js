export const SCHEMES = [
  {
    key: 'unipolar_nrz',
    label: 'Unipolar NRZ',
    short: 'NRZ',
    description: 'Non-Return to Zero — 1→+V, 0→0V, held for full bit duration',
    bipolar: false,
  },
  {
    key: 'unipolar_rz',
    label: 'Unipolar RZ',
    short: 'RZ',
    description: 'Return to Zero — 1→+V for half bit, then returns to 0V',
    bipolar: false,
  },
  {
    key: 'manchester',
    label: 'Manchester',
    short: 'MAN',
    description: 'IEEE 802.3 — 1→high-to-low transition, 0→low-to-high at mid-bit',
    bipolar: false,
  },
  {
    key: 'diff_manchester',
    label: 'Diff. Manchester',
    short: 'DMAN',
    description: 'Always mid-bit transition. 0→transition at start, 1→no start transition',
    bipolar: true,
  },
  {
    key: 'ami',
    label: 'AMI',
    short: 'AMI',
    description: 'Alternate Mark Inversion — 0→0V, 1s alternate between +V and −V',
    bipolar: true,
  },
  {
    key: 'pseudo_ternary',
    label: 'Pseudo-Ternary',
    short: 'PT',
    description: 'Inverse AMI — 1→0V, 0s alternate between +V and −V',
    bipolar: true,
  },
]

export const SCHEME_MAP = Object.fromEntries(SCHEMES.map(s => [s.key, s]))

// Shared Plotly config — no toolbar, no logo
export const PLOTLY_CONFIG = {
  displayModeBar: false,
  responsive: true,
}

// Shared dark theme layout base — spread and override per plot
export const DARK_LAYOUT = {
  paper_bgcolor: '#0A0A0F',
  plot_bgcolor:  '#111118',
  font: {
    family: 'DM Sans, sans-serif',
    color:  '#A0A0B0',
    size:   11,
  },
  xaxis: {
    gridcolor:     'rgba(255,255,255,0.05)',
    linecolor:     'rgba(255,255,255,0.1)',
    tickcolor:     'rgba(255,255,255,0.1)',
    zerolinecolor: 'rgba(255,255,255,0.1)',
    tickfont: { color: '#A0A0B0', size: 10 },
  },
  yaxis: {
    gridcolor:     'rgba(255,255,255,0.05)',
    linecolor:     'rgba(255,255,255,0.1)',
    tickcolor:     'rgba(255,255,255,0.1)',
    zerolinecolor: 'rgba(255,255,255,0.15)',
    tickfont: { color: '#A0A0B0', size: 10 },
  },
  margin: { t: 36, r: 24, b: 40, l: 52 },
  hovermode: 'x unified',
  hoverlabel: {
    bgcolor:     '#1A1A24',
    bordercolor: '#00D4AA',
    font: { family: 'JetBrains Mono, monospace', color: '#FFFFFF', size: 11 },
  },
  showlegend: false,
}

export const TEAL   = '#00D4AA'
export const AMBER  = '#F59E0B'
export const WHITE  = '#FFFFFF'

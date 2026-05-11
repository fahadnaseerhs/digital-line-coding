import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null, info: null }
  }

  componentDidCatch(error, info) {
    this.setState({ error, info })
    console.error('=== CRASH ===', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          padding: 40,
          background: '#1A0A0A',
          border: '1px solid #EF4444',
          borderRadius: 12,
          margin: 32,
          fontFamily: 'JetBrains Mono, monospace',
        }}>
          <div style={{ color: '#EF4444', fontSize: 16, fontWeight: 700, marginBottom: 12 }}>
            Render Error — {this.state.error.message}
          </div>
          <pre style={{ color: '#A0A0B0', fontSize: 11, whiteSpace: 'pre-wrap', overflow: 'auto' }}>
            {this.state.info?.componentStack}
          </pre>
          <button
            onClick={() => this.setState({ error: null, info: null })}
            style={{
              marginTop: 16, padding: '8px 20px', borderRadius: 8,
              background: '#EF4444', color: '#fff', border: 'none', cursor: 'pointer',
            }}
          >
            Retry
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

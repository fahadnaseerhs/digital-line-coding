import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import './styles/animations.css'
import App from './App'
import ErrorBoundary from './components/ErrorBoundary'

// StrictMode removed — it double-invokes effects which breaks Plotly's DOM manipulation
createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
)

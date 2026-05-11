export default function LoadingSpinner({ height = 320 }) {
  return (
    <div style={{
      height,
      background: '#111118',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
    }}>
      {[0, 1, 2, 3, 4].map(i => (
        <div
          key={i}
          style={{
            width: 4,
            height: 28,
            borderRadius: 4,
            background: '#00D4AA',
            opacity: 0.5,
            animation: `skeletonPulse 1s ease-in-out ${i * 0.12}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

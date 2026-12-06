import { AI_STATE_MOTION } from './Component'

export default function Demo() {
  return (
    <div className="w-full max-w-xl p-6">
      <p className="mb-3 text-sm text-muted-foreground">The shared AI state settings every Smooth UI AI part reads (no visual of its own).</p>
      <table className="w-full text-sm">
        <thead><tr className="text-left text-muted-foreground"><th>State</th><th>Motif</th><th>Intensity</th><th>Glow</th><th>Speed</th></tr></thead>
        <tbody>
          {Object.entries(AI_STATE_MOTION).map(([state, m]) => (
            <tr key={state} className="border-t"><td className="py-1 font-medium">{state}</td><td>{m.motif}</td><td>{m.intensity}</td><td>{m.glow}</td><td>{m.speed}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

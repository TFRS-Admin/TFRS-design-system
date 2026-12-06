import { ReactionBar } from './Component'

export default function Demo() {
  return (
    <div className="p-16 flex justify-center">
      <ReactionBar
        reactions={[
          { id: 'like', emoji: '👍', label: 'Like', color: '#2563eb' },
          { id: 'love', emoji: '❤️', label: 'Love', color: '#e11d48' },
          { id: 'wow', emoji: '😮', label: 'Wow', color: '#d97706' },
        ]}
      />
    </div>
  )
}

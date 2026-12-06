import LaunchPad from './Component'

export default function Demo() {
  return (
    <div className="h-80 w-full">
      <LaunchPad
        applications={[
          { id: 1, name: 'Mail', icon: 'https://placehold.co/80x80?text=Mail', category: 'Work' },
          { id: 2, name: 'Notes', icon: 'https://placehold.co/80x80?text=Notes', category: 'Work' },
          { id: 3, name: 'Music', icon: 'https://placehold.co/80x80?text=Music', category: 'Media' },
        ]}
      />
    </div>
  )
}

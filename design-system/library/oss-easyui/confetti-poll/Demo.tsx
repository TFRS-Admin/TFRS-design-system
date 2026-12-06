import { Poll } from './Component'

export default function Demo() {
  return (
    <div className="p-8 flex justify-center">
      <Poll
        question="Which style should the new site use?"
        options={[
          { id: 'a', text: 'Bold and dark', votes: 42, percentage: 42 },
          { id: 'b', text: 'Light and airy', votes: 38, percentage: 38 },
          { id: 'c', text: 'Colourful', votes: 20, percentage: 20 },
        ]}
        totalVotes={100}
      />
    </div>
  )
}

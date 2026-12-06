import Logo from './Component'

const Mark = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}><circle cx="12" cy="12" r="10" /></svg>
)

export default function Demo() {
  return <div className="p-8"><Logo image={Mark} name="Example Co" version="2.0" /></div>
}

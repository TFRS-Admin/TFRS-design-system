import { PricingColumn } from './Component'

export default function Demo() {
  return (
    <div className="max-w-sm p-8">
      <PricingColumn
        name="Pro"
        description="For growing teams"
        price={29}
        priceNote="per month, billed yearly"
        cta={{ variant: 'default', label: 'Get started', href: '#' }}
        features={['Unlimited projects', 'Priority support', 'Custom domains']}
      />
    </div>
  )
}

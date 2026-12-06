import { TransactionListCard } from './Component'

export default function Demo() {
  return (
    <div className="w-full max-w-md p-6">
      <TransactionListCard
        title="Recent transactions"
        transactions={[
          { id: '1', icon: <span>🛒</span>, title: 'Grocery store', subtitle: 'Food', amount: '-$84.20', transactionId: 'TX-1001', date: 'Dec 4', time: '10:12 AM', paymentMethod: 'Visa', paymentInfo: '**** 4242' },
          { id: '2', icon: <span>☕</span>, title: 'Coffee shop', subtitle: 'Drinks', amount: '-$6.50', transactionId: 'TX-1002', date: 'Dec 3', time: '8:40 AM', paymentMethod: 'Mastercard', paymentInfo: '**** 1881' },
        ]}
      />
    </div>
  )
}

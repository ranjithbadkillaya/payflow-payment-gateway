import Navbar from '../components/Navbar'
import StatusScreen from '../components/StatusScreen'
import usePaymentStore from '../store/paymentStore'

function ResultPage() {
  const status = usePaymentStore(
    (state) => state.paymentStatus
  )

  return (
    <div>
      <Navbar />
      <StatusScreen status={status} />
    </div>
  )
}

export default ResultPage
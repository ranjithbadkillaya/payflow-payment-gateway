
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './StatusScreen.css'
import mockPayment from '../services/mockPayment'
import usePaymentStore from '../store/paymentStore'

function StatusScreen({ status = 'success' }) {
  const navigate = useNavigate()
  const [isRetrying, setIsRetrying] = useState(false)

const setPaymentStatus = usePaymentStore(
  (state) => state.setPaymentStatus
)

const updateTransaction = usePaymentStore(
  (state) => state.updateTransaction
)
const incrementAttempts = usePaymentStore(
  (state) => state.incrementAttempts
)


   const transactions = usePaymentStore(
  (state) => state.transactions
)

const transaction = transactions[0]
async function handleRetry() {
  if (!transaction || transaction.attempts >= 3 || isRetrying) {
    return
  }

  setIsRetrying(true)
  setPaymentStatus('processing')
  incrementAttempts(transaction.transactionId)

  const controller = new AbortController()

  const timeout = setTimeout(() => {
    controller.abort()
  }, 6000)

  try {
    const result = await mockPayment(
      {
        transactionId: transaction.transactionId,
        amount: transaction.amount,
        currency: transaction.currency
      },
      controller.signal
    )

    clearTimeout(timeout)

    setPaymentStatus(result.status)

    updateTransaction(transaction.transactionId, {
      status: result.status
    })
  } catch (error) {
    clearTimeout(timeout)

    const newStatus =
      error.name === 'AbortError' ? 'timeout' : 'failed'

    setPaymentStatus(newStatus)

    updateTransaction(transaction.transactionId, {
      status: newStatus
    })
  } finally {
    setIsRetrying(false)
  }
}

  const statusDetails = {
    processing: {
      icon: '⏳',
      title: 'Payment Processing',
      message: 'Please wait while we process your payment.',
      label: 'Processing',
      className: 'processing'
    },

    success: {
      icon: '✓',
      title: 'Payment Successful!',
      message: 'Your payment has been processed successfully.',
      label: 'Successful',
      className: 'success'
    },

    failed: {
      icon: '✕',
      title: 'Payment Failed',
      message: 'Unfortunately, your payment could not be completed.',
      label: 'Failed',
      className: 'failed'
    },

    timeout: {
      icon: '⌛',
      title: 'Payment Timed Out',
      message: 'The payment request took too long. Please try again.',
      label: 'Timeout',
      className: 'timeout'
    }
  }

  const currentStatus = statusDetails[status] || statusDetails.success

  return (
    <div className="status-page">
      <div className="status-card">

        <div className={`status-icon ${currentStatus.className}-icon`}>
          {currentStatus.icon}
        </div>

        <h1>{currentStatus.title}</h1>

        <p className="status-message">
          {currentStatus.message}
        </p>

        <div className="transaction-info">

          <div>
            <span>Transaction ID</span>
            <strong>{transaction?.transactionId || 'N/A'}</strong>
          </div>

          <div>
            <span>Amount</span>
            <strong>
  {transaction
    ? `${transaction.currency === 'USD' ? '$' : '₹'} ${Number(transaction.amount).toLocaleString('en-IN')}`
    : 'N/A'}
</strong>
          </div>

          <div>
            <span>Payment Status</span>
            <strong className={`${currentStatus.className}-text`}>
              {currentStatus.label}
            </strong>
          </div>
          <div>
  <span>Payment Attempts</span>
  <strong>{transaction?.attempts || 1} / 3</strong>
</div>

        </div>

        {status === 'failed' || status === 'timeout' ? (
         <button
  className="status-button"
  onClick={handleRetry}
  disabled={isRetrying || !transaction || transaction.attempts >= 3}
>
  {isRetrying ? 'Retrying...' : 'Retry Payment'}
</button>
        ) : status === 'success' ? (
         <button
  className="status-button"
  onClick={() => navigate('/')}
>
  Back to Payment
</button>
        ) : (
          <p className="processing-note">
            Please do not refresh or close this page.
          </p>
        )}

      </div>
    </div>
  )
}

export default StatusScreen

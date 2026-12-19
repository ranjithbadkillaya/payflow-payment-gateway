
import Navbar from '../components/Navbar'
import TransactionHistory from '../components/TransactionHistory'
import usePaymentStore from '../store/paymentStore'
import './HistoryPage.css'

function HistoryPage() {
  const transactions = usePaymentStore(
    (state) => state.transactions
  )

  const totalTransactions = transactions.length

  const successfulTransactions = transactions.filter(
    (transaction) => transaction.status === 'success'
  ).length

  const failedTransactions = transactions.filter(
    (transaction) => transaction.status === 'failed'
  ).length

  const totalAmount = transactions
    .filter((transaction) => transaction.status === 'success')
    .reduce((total, transaction) => {
      return total + Number(transaction.amount)
    }, 0)

  return (
    <div className="history-page">
      <Navbar />

      <div className="history-container">

        <div className="history-heading">
          <div>
            <h1>Transaction History</h1>
            <p>View and manage your recent payments.</p>
          </div>

          <button className="download-btn">
            Download Report
          </button>
        </div>

        <div className="history-summary">

          <div className="summary-card">
            <span>Total Transactions</span>
            <h2>{totalTransactions}</h2>
          </div>

          <div className="summary-card">
            <span>Successful</span>
            <h2 className="green-text">
              {successfulTransactions}
            </h2>
          </div>

          <div className="summary-card">
            <span>Failed</span>
            <h2 className="red-text">
              {failedTransactions}
            </h2>
          </div>

          <div className="summary-card">
            <span>Total Amount (INR equivalent not converted)</span>
            <h2>₹ {totalAmount.toLocaleString('en-IN')}</h2>
          </div>

        </div>

        <TransactionHistory />

      </div>
    </div>
  )
}

export default HistoryPage

import { useState } from 'react'
import './TransactionHistory.css'
import usePaymentStore from '../store/paymentStore'


function TransactionHistory() {
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const transactions = usePaymentStore(
    (state) => state.transactions
  )

  return (
    <div className="transaction-container">

      <div className="transaction-header">
        <h2>Recent Transactions</h2>
      </div>

      <div className="transaction-table">
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Payment Method</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {transactions.length > 0 ? (
              transactions.map((transaction) => (
               <tr
  key={transaction.transactionId}
  onClick={() => setSelectedTransaction(transaction)}
  style={{ cursor: 'pointer' }}
>
                  <td>{transaction.transactionId}</td>

                  <td>
                    {new Date(transaction.timestamp).toLocaleString('en-IN')}
                  </td>

                  <td>Card</td>

                  <td>
                    {transaction.currency === 'USD' ? '$' : '₹'}
                    {Number(transaction.amount).toLocaleString('en-IN')}
                  </td>

                  <td>
                    <span
                      className={`status-badge ${transaction.status}`}
                    >
                      {transaction.status.charAt(0).toUpperCase() +
                        transaction.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {selectedTransaction && (
  <div className="transaction-details">
    <h3>Transaction Details</h3>

    <p>
      <strong>Transaction ID:</strong> {selectedTransaction.transactionId}
    </p>

    <p>
      <strong>Amount:</strong> {selectedTransaction.currency === 'USD' ? '$' : '₹'}
      {selectedTransaction.amount}
    </p>

    <p>
      <strong>Status:</strong> {selectedTransaction.status}
    </p>

    <p>
      <strong>Attempts:</strong> {selectedTransaction.attempts} / 3
    </p>

    <p>
      <strong>Date:</strong> {new Date(selectedTransaction.timestamp).toLocaleString()}
    </p>

    <button onClick={() => setSelectedTransaction(null)}>
      Close Details
    </button>
  </div>
)}
      </div>

    </div>
  )
}

export default TransactionHistory

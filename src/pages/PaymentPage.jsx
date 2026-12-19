
import { useState } from 'react'
import Navbar from '../components/Navbar'
import PaymentForm from '../components/PaymentForm'
import CardPreview from '../components/CardPreview'
import './PaymentPage.css'

function PaymentPage() {
  const [previewData, setPreviewData] = useState({
    cardholderName: '',
    cardNumber: '',
    expiry: '',
    cardType: ''
  })

  return (
    <div className="payment-page">
      <Navbar />

      <div className="payment-container">
        <div className="payment-heading">
          <h1>Complete Your Payment</h1>
          <p>Enter your card details to make a secure payment.</p>
        </div>

        <div className="payment-layout">
          <div className="payment-form-section">
            <h2>Payment Details</h2>
            <p>Enter your card information below.</p>

            <PaymentForm onPreviewChange={setPreviewData} />
          </div>

          <div className="card-preview-section">
            <h2>Card Preview</h2>

            <CardPreview
              cardholderName={previewData.cardholderName}
              cardNumber={previewData.cardNumber}
              expiry={previewData.expiry}
              cardType={previewData.cardType}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentPage

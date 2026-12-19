import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import mockPayment from '../services/mockPayment'
import usePaymentStore from '../store/paymentStore'
import './PaymentForm.css'


function PaymentForm({ onPreviewChange }) {
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [amount, setAmount] = useState('')
const [currency, setCurrency] = useState('INR')
const [cardholderName, setCardholderName] = useState('')
const isFormValid =
  !validateName(cardholderName) &&
  !validateCardNumber(cardNumber) &&
  !validateExpiry(expiry) &&
  !validateCvv(cvv) &&
  !validateAmount(amount)

  const [touched, setTouched] = useState({
  cardholderName: false,
  cardNumber: false,
  expiry: false,
  cvv: false,
  amount: false
})
const [isSubmitting, setIsSubmitting] = useState(false)

const navigate = useNavigate()

const setPaymentStatus = usePaymentStore(
  (state) => state.setPaymentStatus
)

const addTransaction = usePaymentStore(
  (state) => state.addTransaction
)
const updateTransaction = usePaymentStore(
  (state) => state.updateTransaction
)


async function handlePayment() {
  if (isSubmitting || !isFormValid) return

  setIsSubmitting(true)

  const transactionId = crypto.randomUUID()
  const controller = new AbortController()

  const transaction = {
    transactionId,
    amount,
    currency,
    status: 'processing',
    timestamp: new Date().toISOString(),
    attempts: 1
  }

  addTransaction(transaction)
  setPaymentStatus('processing')
  navigate('/result')

  const timeout = setTimeout(() => {
    controller.abort()
  }, 6000)

  try {
    const payload = {
      transactionId,
      amount,
      currency,
      cardholderName,
      cardNumber,
      expiry,
      cvv
    }

    const result = await mockPayment(payload, controller.signal)

    clearTimeout(timeout)

    setPaymentStatus(result.status)

    updateTransaction(transactionId, {
      status: result.status
    })

    
  } catch (error) {
    clearTimeout(timeout)

    const status = error.name === 'AbortError' ? 'timeout' : 'failed'

    setPaymentStatus(status)

    updateTransaction(transactionId, {
      status
    })

    
  }
}

function handleCardNumberChange(event) {
  let value = event.target.value.replace(/\D/g, '')

  if (value.startsWith('34') || value.startsWith('37')) {
    value = value.slice(0, 15)
    value = value.replace(/^(\d{4})(\d{0,6})(\d{0,5}).*/, 
      (match, first, second, third) => {
        return [first, second, third].filter(Boolean).join(' ')
      })
  } else {
    value = value.slice(0, 16)
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  setCardNumber(value)
}
  function getCardType(number) {
  const digits = number.replace(/\D/g, '')

  if (/^4/.test(digits)) {
    return 'VISA'
  }

  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(digits)) {
    return 'MASTERCARD'
  }

  if (/^3[47]/.test(digits)) {
    return 'AMEX'
  }

  return ''
}


function handleExpiryChange(event) {
  let value = event.target.value.replace(/\D/g, '')

  value = value.slice(0, 4)

  if (value.length >= 3) {
    value = value.slice(0, 2) + '/' + value.slice(2)
  }

  setExpiry(value)
}


function validateExpiry(value) {
  if (!/^\d{2}\/\d{2}$/.test(value)) {
    return 'Enter expiry in MM/YY format'
  }

  const [month, year] = value.split('/').map(Number)

  if (month < 1 || month > 12) {
    return 'Enter a valid month'
  }

  const currentDate = new Date()
  const currentYear = currentDate.getFullYear() % 100
  const currentMonth = currentDate.getMonth() + 1

  if (
    year < currentYear ||
    (year === currentYear && month < currentMonth)
  ) {
    return 'Card has expired'
  }

  return ''
}

function handleCvvChange(event) {
  let value = event.target.value.replace(/\D/g, '')

  const cardType = getCardType(cardNumber)
  const maxLength = cardType === 'AMEX' ? 4 : 3

  value = value.slice(0, maxLength)

  setCvv(value)
}


function validateAmount(value) {
  if (value === '') {
    return 'Please enter an amount'
  }

  if (!/^\d+(\.\d{1,2})?$/.test(value) || Number(value) <= 0) {
    return 'Enter a valid amount greater than zero'
  }

  return ''
}



function validateName(value) {
  if (!value.trim()) {
    return 'Cardholder name is required'
  }

  if (value.trim().length < 3) {
    return 'Name must contain at least 3 characters'
  }

  if (!/^[a-zA-Z ]+$/.test(value)) {
    return 'Enter a valid name'
  }

  return ''
}

function validateCardNumber(value) {
  const digits = value.replace(/\D/g, '')
  const cardType = getCardType(value)

  if (!cardType) {
    return 'Enter a valid Visa, Mastercard or Amex number'
  }

  if (cardType === 'AMEX' && digits.length !== 15) {
    return 'Amex card number must contain 15 digits'
  }

  if (
    (cardType === 'VISA' || cardType === 'MASTERCARD') &&
    digits.length !== 16
  ) {
    return 'Card number must contain 16 digits'
  }

  return ''
}

function validateCvv(value) {
  const cardType = getCardType(cardNumber)
  const requiredLength = cardType === 'AMEX' ? 4 : 3

  if (!cardType) {
    return 'Enter a valid card number first'
  }

  if (value.length !== requiredLength) {
    return `CVV must contain ${requiredLength} digits`
  }

  return ''
}


useEffect(() => {
  onPreviewChange({
    cardholderName,
    cardNumber,
    expiry,
    cardType: getCardType(cardNumber)
  })
}, [cardholderName, cardNumber, expiry, onPreviewChange])



  return (
    <div className="payment-form">

      <div className="form-group">
       <label htmlFor="cardholderName">Cardholder Name</label>
    <input
  id="cardholderName"
  type="text"
  placeholder="Enter cardholder name"
  value={cardholderName}
  onChange={(e) => setCardholderName(e.target.value)}
  onBlur={() => setTouched(prev => ({
    ...prev,
    cardholderName: true
  }))}
  aria-invalid={touched.cardholderName && !!validateName(cardholderName)}
  aria-describedby="name-error"
/>

{touched.cardholderName && validateName(cardholderName) && (
  <p id="name-error" className="error-message">
    {validateName(cardholderName)}
  </p>
)}

      </div>

      <div className="form-group">
        <label htmlFor="cardNumber">Card Number</label>
       <input
  id="cardNumber"
  type="text"
  placeholder="0000 0000 0000 0000"
  value={cardNumber}
  onChange={handleCardNumberChange}
  onBlur={() => setTouched(prev => ({
    ...prev,
    cardNumber: true
  }))}
  aria-invalid={touched.cardNumber && !!validateCardNumber(cardNumber)}
  aria-describedby="card-error"
  maxLength={getCardType(cardNumber) === 'AMEX' ? 17 : 19}
/>

{touched.cardNumber && validateCardNumber(cardNumber) && (
  <p id="card-error" className="error-message">
    {validateCardNumber(cardNumber)}
  </p>
)}
<p className="card-type">
  {getCardType(cardNumber)}
</p>
      </div>

      <div className="form-row">

        <div className="form-group">
         <label htmlFor="expiry">Expiry Date</label>
       <input
  id="expiry"
  type="text"
  placeholder="MM/YY"
  value={expiry}
  onChange={handleExpiryChange}
  onBlur={() => setTouched(prev => ({
    ...prev,
    expiry: true
  }))}
  aria-invalid={touched.expiry && !!validateExpiry(expiry)}
  aria-describedby="expiry-error"
  maxLength={5}
/>
{touched.expiry && validateExpiry(expiry) && (
  <p id="expiry-error" className="error-message">
    {validateExpiry(expiry)}
  </p>
)}
        </div>

        <div className="form-group">
         <label htmlFor="cvv">CVV</label>
          <input
  id="cvv"
  type="password"
  placeholder="CVV"
  value={cvv}
  onChange={handleCvvChange}
  onBlur={() => setTouched(prev => ({
    ...prev,
    cvv: true
  }))}
  aria-invalid={touched.cvv && !!validateCvv(cvv)}
  aria-describedby="cvv-error"
  maxLength={getCardType(cardNumber) === 'AMEX' ? 4 : 3}
/>
{touched.cvv && validateCvv(cvv) && (
  <p id="cvv-error" className="error-message">
    {validateCvv(cvv)}
  </p>
)}
        </div>

      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount</label>
        <div className="amount-input">
         <input
  id="amount"
  type="number"
  placeholder="Enter amount"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
  onBlur={() => setTouched(prev => ({
    ...prev,
    amount: true
  }))}
  aria-invalid={touched.amount && !!validateAmount(amount)}
  aria-describedby="amount-error"
  min="0.01"
  step="0.01"
/>
{touched.amount && validateAmount(amount) && (
  <p id="amount-error" className="error-message">
    {validateAmount(amount)}
  </p>
)}

         <select
  value={currency}
  onChange={(e) => setCurrency(e.target.value)}
>
  <option value="INR">INR (₹)</option>
  <option value="USD">USD ($)</option>
</select>
        </div>
      </div>

     <button
  className="pay-button"
  disabled={!isFormValid || isSubmitting}
  onClick={handlePayment}
>
  {isSubmitting ? 'Processing...' : 'Pay Now'}
</button>
      <p className="secure-note">
         Your payment information is secure.
      </p>

    </div>
  )
}

export default PaymentForm

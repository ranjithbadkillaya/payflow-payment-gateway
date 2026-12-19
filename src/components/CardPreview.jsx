
import './CardPreview.css'

function CardPreview({
  cardholderName,
  cardNumber,
  expiry,
  cardType
}) {
  return (
    <div className="card-preview">
      <div className="bank-card">

        <div className="card-top">
          <div className="card-chip"></div>
          <span className="card-brand">
            {cardType || 'CARD'}
          </span>
        </div>

        <div className="card-number">
          {cardNumber || '0000 0000 0000 0000'}
        </div>

        <div className="card-bottom">
          <div>
            <span className="card-label">CARDHOLDER NAME</span>
            <p>{cardholderName || 'YOUR NAME'}</p>
          </div>

          <div>
            <span className="card-label">EXPIRES</span>
            <p>{expiry || 'MM/YY'}</p>
          </div>
        </div>

      </div>

      <div className="card-security">
        <span>🔒</span>
        <p>Your card details are protected with secure encryption.</p>
      </div>
    </div>
  )
}

export default CardPreview

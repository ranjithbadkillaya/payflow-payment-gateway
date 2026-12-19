function mockPayment(payload, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Payment cancelled', 'AbortError'))
      return
    }

    const random = Math.random()
    let outcome
    let delay

    if (random < 0.60) {
      outcome = 'success'
      delay = 2000
    } else if (random < 0.85) {
      outcome = 'failed'
      delay = 2000
    } else {
      outcome = 'timeout'
      delay = 8000
    }

    const timer = setTimeout(() => {
      resolve({
        status: outcome,
        message:
          outcome === 'success'
            ? 'Payment completed successfully'
            : outcome === 'failed'
              ? 'Payment was declined'
              : 'Payment response delayed',
        transactionId: payload.transactionId
      })
    }, delay)

    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Payment cancelled', 'AbortError'))
    }, { once: true })
  })
}

export default mockPayment
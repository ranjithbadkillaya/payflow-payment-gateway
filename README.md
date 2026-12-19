# PayFlow – Payment Gateway

A responsive payment gateway simulation built using React.js. PayFlow allows users to enter card details, validate payment information, simulate payment processing, retry failed transactions, and view transaction history.

## 🚀 Live Demo

[View PayFlow Live](https://payflow-payment-gateway-m3q9.vercel.app)

## 💻 GitHub Repository

[PayFlow – Payment Gateway](https://github.com/ranjithbadkillaya/payflow-payment-gateway)

## ✨ Features

- **Payment Form:** Enter cardholder name, card number, expiry date, CVV and payment amount.
- **Real-Time Validation:** Validate user inputs and display helpful error messages.
- **Card Detection:** Detect Visa, Mastercard and American Express.
- **Live Card Preview:** Preview card details while typing.
- **Currency Selection:** Supports INR and USD.
- **Payment Simulation:** Simulates Processing, Success, Failed and Timeout states.
- **Retry Mechanism:** Allows a maximum of three attempts per transaction.
- **Transaction History:** Stores transactions and displays their details.
- **Persistent Storage:** Uses localStorage through Zustand persistence.
- **Responsive Design:** Designed for desktop and mobile screens.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Zustand
- React Router
- Vite
- Git and GitHub
- Vercel

## ⚙️ Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/ranjithbadkillaya/payflow-payment-gateway.git
   ```

2. Navigate to the project directory:

   ```bash
   cd payflow-payment-gateway
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal.

## 💳 Payment Simulation

This project uses a mock payment service to simulate payment gateway responses. It does not process actual payments or connect to a real bank or payment provider.

Payment outcomes include:
- Success
- Failed
- Timeout
- Processing

The application also supports retry attempts using the same transaction ID.

## 📁 Project Structure

```text
src/
├── assets/
├── components/
│   ├── CardPreview.jsx
│   ├── Navbar.jsx
│   ├── PaymentForm.jsx
│   ├── StatusScreen.jsx
│   └── TransactionHistory.jsx
├── pages/
│   ├── HistoryPage.jsx
│   ├── PaymentPage.jsx
│   └── ResultPage.jsx
├── services/
│   └── mockPayment.js
├── store/
│   └── paymentStore.js
├── App.jsx
├── main.jsx
└── index.css
```

## 🔒 Disclaimer

PayFlow is an educational frontend project created to demonstrate payment form validation, simulated payment processing, transaction management and state management.

It is not a real payment gateway. Do not enter actual payment card details.

## 👨‍💻 Developer

**P B Ranjith**

GitHub: [ranjithbadkillaya](https://github.com/ranjithbadkillaya)

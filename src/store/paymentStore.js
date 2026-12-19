
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const usePaymentStore = create(
  persist(
    (set) => ({
      paymentStatus: 'idle',
      transactions: [],

      setPaymentStatus: (status) =>
        set({ paymentStatus: status }),

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [transaction, ...state.transactions]
        })),

      updateTransaction: (transactionId, updates) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.transactionId === transactionId
              ? { ...transaction, ...updates }
              : transaction
          )
        })),

      incrementAttempts: (transactionId) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.transactionId === transactionId
              ? {
                  ...transaction,
                  attempts: transaction.attempts + 1
                }
              : transaction
          )
        }))
    }),
    {
      name: 'payflow-storage',
      partialize: (state) => ({
        transactions: state.transactions
      })
    }
  )
)

export default usePaymentStore

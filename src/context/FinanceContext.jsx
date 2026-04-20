import { createContext, useContext, useEffect, useState } from "react"
import { v4 as uuidv4 } from "uuid"

const FinanceContext = createContext()

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([])
  const [budget, setBudget] = useState(0)

  // ✅ Load from localStorage
  useEffect(() => {
    const storedTransactions = localStorage.getItem("transactions")
    const storedBudget = localStorage.getItem("budget")

    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions))
    }
    if (storedBudget) {
      setBudget(JSON.parse(storedBudget))
    }
  }, [])

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(budget))
  }, [budget])

  // ✅ Add Transaction
  const addTransaction = (data) => {
    const newTransaction = {
      id: uuidv4(),
      ...data,
    }
    setTransactions((prev) => [newTransaction, ...prev])
  }

  // ✅ Delete Transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    )
  }

  // ✅ Update Transaction
  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === id
          ? { ...transaction, ...updatedData }
          : transaction
      )
    )
  }

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budget,
        setBudget,
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </FinanceContext.Provider>
  )
}

// ✅ Custom hook (clean access)
export const useFinance = () => useContext(FinanceContext)
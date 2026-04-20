import { useFinance } from "../context/FinanceContext"

export default function Dashboard() {
  const { transactions } = useFinance()

  // 💰 Calculations
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0)

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0)

  const balance = income - expense

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* 💳 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Income */}
        <div className="bg-white shadow-md rounded-xl p-5">
          <p className="text-gray-500">Total Income</p>
          <h2 className="text-2xl font-bold text-green-500">
            ₹{income.toLocaleString()}
          </h2>
        </div>

        {/* Expense */}
        <div className="bg-white shadow-md rounded-xl p-5">
          <p className="text-gray-500">Total Expense</p>
          <h2 className="text-2xl font-bold text-red-500">
            ₹{expense.toLocaleString()}
          </h2>
        </div>

        {/* Balance */}
        <div className="bg-white shadow-md rounded-xl p-5">
          <p className="text-gray-500">Net Balance</p>
          <h2
            className={`text-2xl font-bold ${
              balance >= 0 ? "text-green-500" : "text-red-500"
            }`}
          >
            ₹{balance.toLocaleString()}
          </h2>
        </div>

      </div>
    </div>
  )
}
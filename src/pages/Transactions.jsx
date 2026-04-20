import { useFinance } from "../context/FinanceContext"
import { useState } from "react"
import useDebounce from "../hooks/useDebounce"
import { useNavigate } from "react-router-dom"

export default function Transactions() {
  const { transactions, deleteTransaction } = useFinance()
  const navigate = useNavigate()

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [type, setType] = useState("")
  const [sortBy, setSortBy] = useState("date")

  const debouncedSearch = useDebounce(search, 300)

  const processedTransactions = transactions
    .filter((t) => {
      const matchesSearch =
        t.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        (t.notes || "").toLowerCase().includes(debouncedSearch.toLowerCase())

      const matchesCategory = category ? t.category === category : true
      const matchesType = type ? t.type === type : true

      return matchesSearch && matchesCategory && matchesType
    })
    .sort((a, b) => {
      if (sortBy === "amount") return b.amount - a.amount
      return new Date(b.date) - new Date(a.date)
    })

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Transactions</h1>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          className="border rounded-lg px-3 py-2"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border rounded-lg px-3 py-2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Rent</option>
        </select>

        <select
          className="border rounded-lg px-3 py-2"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="border rounded-lg px-3 py-2"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
      </div>

      {/* List */}
      <div className="space-y-4">
        {processedTransactions.map((t) => (
          <div
            key={t.id}
            className="bg-white shadow rounded-xl p-4 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{t.title}</h3>
              <p className="text-sm text-gray-500">
                {t.category} • {new Date(t.date).toLocaleDateString()}
              </p>
            </div>

            <div className="text-right">
              <p
                className={`font-bold ${
                  t.type === "expense"
                    ? "text-red-500"
                    : "text-green-500"
                }`}
              >
                ₹{t.amount}
              </p>

              {/* ✅ EDIT + DELETE */}
              <div className="flex gap-2 justify-end mt-1">
                <button
                  onClick={() =>
                    navigate("/transactions/new", { state: t })
                  }
                  className="text-blue-500 text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTransaction(t.id)}
                  className="text-red-500 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
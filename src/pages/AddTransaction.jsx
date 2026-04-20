import { useForm } from "react-hook-form"
import { useFinance } from "../context/FinanceContext"
import { toast } from "react-toastify"
import { useLocation, useNavigate } from "react-router-dom"

export default function AddTransaction() {
  // ✅ added updateTransaction
  const { addTransaction, updateTransaction } = useFinance()

  // ✅ added routing helpers
  const location = useLocation()
  const navigate = useNavigate()

  // ✅ existing data if coming from Edit
  const existingData = location.state

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    // ✅ prefill form when editing
    defaultValues: existingData || {},
  })

  const onSubmit = (data) => {
    if (existingData?.id) {
      // ✅ EDIT MODE
      updateTransaction(existingData.id, {
        ...data,
        amount: Number(data.amount),
        recurring: data.recurring || false,
      })
      toast.success("Transaction updated!")
    } else {
      // ✅ ADD MODE (your original logic untouched)
      addTransaction({
        ...data,
        amount: Number(data.amount),
        recurring: data.recurring || false,
      })
      toast.success("Transaction added!")
    }

    reset()
    navigate("/transactions") // ✅ go back after submit
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* ✅ dynamic title */}
      <h1 className="text-3xl font-bold mb-6">
        {existingData ? "Edit Transaction" : "Add Transaction"}
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-xl shadow space-y-4"
      >
        {/* Title */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Title</label>
          <input
            {...register("title", { required: "Title is required" })}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="e.g. Grocery shopping"
          />
          <p className="text-red-500 text-sm">{errors.title?.message}</p>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Amount</label>
          <input
            type="number"
            {...register("amount", { required: "Amount is required" })}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
            placeholder="₹"
          />
          <p className="text-red-500 text-sm">{errors.amount?.message}</p>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Category</label>
          <select
            {...register("category", { required: "Category required" })}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Select category</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Rent</option>
            <option>Shopping</option>
            <option>Entertainment</option>
            <option>Health</option>
            <option>Utilities</option>
            <option>Subscriptions</option>
          </select>
          <p className="text-red-500 text-sm">{errors.category?.message}</p>
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Type</label>
          <select
            {...register("type", { required: "Type required" })}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Select type</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <p className="text-red-500 text-sm">{errors.type?.message}</p>
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Date</label>
          <input
            type="date"
            {...register("date", { required: "Date required" })}
            className="w-full border rounded-lg px-3 py-2"
          />
          <p className="text-red-500 text-sm">{errors.date?.message}</p>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Notes</label>
          <textarea
            {...register("notes")}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Optional notes..."
          />
        </div>

        {/* Recurring */}
        <div className="flex items-center gap-2">
          <input type="checkbox" {...register("recurring")} />
          <label className="text-sm text-gray-600">
            Recurring transaction
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          {existingData ? "Update Transaction" : "Add Transaction"}
        </button>
      </form>
    </div>
  )
}
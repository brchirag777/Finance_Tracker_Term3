import { useFinance } from "../context/FinanceContext"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from "recharts"

export default function Analytics() {
  const { transactions } = useFinance()

  // 📊 1. Category-wise expenses (Pie)
  const categoryData = Object.values(
    transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, curr) => {
        acc[curr.category] = acc[curr.category] || {
          name: curr.category,
          value: 0,
        }
        acc[curr.category].value += Number(curr.amount)
        return acc
      }, {})
  )

  // 📈 2. Monthly trend (Line)
  const monthlyData = Object.values(
    transactions.reduce((acc, curr) => {
      const month = new Date(curr.date).toLocaleString("default", {
        month: "short",
      })

      acc[month] = acc[month] || { name: month, amount: 0 }
      acc[month].amount += Number(curr.amount)

      return acc
    }, {})
  )

  // 📊 3. Income vs Expense (Bar)
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0)

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0)

  const comparisonData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ]

  const COLORS = ["#0088FE", "#FF8042", "#00C49F", "#FFBB28"]

  return (
    <div style={{ padding: "20px" }}>
      <h1>Analytics</h1>

      {/* 🥧 Pie Chart */}
      <h3>Spending by Category</h3>
      <PieChart width={300} height={300}>
        <Pie
          data={categoryData}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
        >
          {categoryData.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>

      {/* 📈 Line Chart */}
      <h3>Monthly Trend</h3>
      <LineChart width={400} height={300} data={monthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="amount" />
      </LineChart>

      {/* 📊 Bar Chart */}
      <h3>Income vs Expense</h3>
      <BarChart width={400} height={300} data={comparisonData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" />
      </BarChart>
    </div>
  )
}
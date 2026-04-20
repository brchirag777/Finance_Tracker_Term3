import { Link, useLocation } from "react-router-dom"

export default function NavbarComponent() {
  const { pathname } = useLocation()

  const linkStyle = (path) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      pathname === path
        ? "bg-blue-500 text-white"
        : "text-gray-600 hover:bg-gray-200 hover:text-black"
    }`

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <h1 className="text-xl font-bold text-blue-600">
        Finance Tracker
      </h1>

      {/* Links */}
      <div className="flex gap-3">
        <Link to="/dashboard" className={linkStyle("/dashboard")}>
          Dashboard
        </Link>

        <Link to="/transactions" className={linkStyle("/transactions")}>
          Transactions
        </Link>

        <Link to="/transactions/new" className={linkStyle("/transactions/new")}>
          Add
        </Link>

        <Link to="/budget" className={linkStyle("/budget")}>
          Budget
        </Link>

        <Link to="/analytics" className={linkStyle("/analytics")}>
          Analytics
        </Link>
      </div>
    </nav>
  )
}
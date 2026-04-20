import { Routes, Route, Navigate } from "react-router-dom"
import { ToastContainer } from "react-toastify"

import Layout from "./components/Layout.jsx"

// Pages
import Dashboard from "./pages/Dashboard"
import Transactions from "./pages/Transactions"
import AddTransaction from "./pages/AddTransaction"
import Budget from "./pages/Budget"
import Analytics from "./pages/Analytics"

function App() {
  return (
    
    <>
    
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />

        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/transactions"
          element={
            <Layout>
              <Transactions />
            </Layout>
          }
        />

        <Route
          path="/transactions/new"
          element={
            <Layout>
              <AddTransaction />
            </Layout>
          }
        />

        <Route
          path="/budget"
          element={
            <Layout>
              <Budget />
            </Layout>
          }
        />

        <Route
          path="/analytics"
          element={
            <Layout>
              <Analytics />
            </Layout>
          }
        />
      </Routes>

      <ToastContainer />
    </>
  )
}

export default App
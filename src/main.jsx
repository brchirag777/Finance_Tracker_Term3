import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import "./index.css"
import { BrowserRouter } from 'react-router-dom'
import { FinanceProvider } from './context/FinanceContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <FinanceProvider>
      <App />
    </FinanceProvider>
  </BrowserRouter>
)

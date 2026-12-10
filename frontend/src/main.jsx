import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AppProvider from './context/AppContext.js'
import { Toaster } from "sonner"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <Toaster
        toastOptions={{
          // unstyled: true,
          classNames: {
            toast: "bg-white border border-slate-200 rounded-xl shadow-lg p-4 flex items-center gap-3",
            title: "text-black font-semibold",
            description: "text-gray text-sm",
            success: "!bg-green-600 !text-white",
            error: "!bg-red-600 !text-white",
          },
        }}
      />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppProvider>
  </StrictMode>,
)

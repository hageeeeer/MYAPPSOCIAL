import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify'
import './index.css'
import App from './App.tsx'
import AuthContextProvider from './context/AuthContext.tsx'

createRoot(document.getElementById('root')!).render(

  <AuthContextProvider>
    <App />
    <ToastContainer position="top-right" autoClose={4000} limit={3} rtl />
  </AuthContextProvider>

)
